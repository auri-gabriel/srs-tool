import {
  createServer,
  type IncomingMessage,
  type ServerResponse,
} from 'node:http';
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { randomUUID } from 'node:crypto';
import {
  createProjectDraft,
  createRevision,
  serializeMarkdown,
  validateProject,
  type Project,
} from '../../../packages/domain/src/index.ts';
import {
  convertMarkdown,
  ConversionError,
  type ExportFormat,
} from './conversion.ts';

const port = Number(process.env.API_PORT ?? 3000);
const dataFile = process.env.SRS_DATA_FILE ?? '.data/projects.json';
const maxBodyBytes = 1_000_000;

type ProjectStore = Record<string, Project>;

function isProject(value: unknown): value is Project {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Partial<Project>;
  return (
    typeof candidate.id === 'string' &&
    typeof candidate.title === 'string' &&
    Array.isArray(candidate.sections) &&
    Array.isArray(candidate.requirements) &&
    Array.isArray(candidate.stakeholders) &&
    Array.isArray(candidate.glossary) &&
    Array.isArray(candidate.needs) &&
    Array.isArray(candidate.verificationRecords) &&
    Array.isArray(candidate.reviewDecisions) &&
    Array.isArray(candidate.waivers) &&
    Array.isArray(candidate.revisions)
  );
}

async function readStore(): Promise<ProjectStore> {
  try {
    const raw = await readFile(dataFile, 'utf8');
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return {};
    return Object.fromEntries(
      Object.entries(parsed).filter(([, value]) => isProject(value)),
    ) as ProjectStore;
  } catch {
    return {};
  }
}

async function writeStore(store: ProjectStore): Promise<void> {
  await mkdir(dirname(dataFile), { recursive: true });
  const temporaryFile = `${dataFile}.tmp`;
  await writeFile(temporaryFile, `${JSON.stringify(store, null, 2)}\n`, 'utf8');
  await rename(temporaryFile, dataFile);
}

function send(response: ServerResponse, status: number, body: unknown): void {
  const payload = JSON.stringify(body);
  response.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
  });
  response.end(payload);
}

function sendText(
  response: ServerResponse,
  status: number,
  body: string,
  contentType: string,
): void {
  response.writeHead(status, {
    'content-type': contentType,
    'cache-control': 'no-store',
  });
  response.end(body);
}

async function readBody(request: IncomingMessage): Promise<unknown> {
  const chunks: Buffer[] = [];
  let size = 0;
  for await (const chunk of request) {
    const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    size += buffer.byteLength;
    if (size > maxBodyBytes) throw new Error('Request body is too large.');
    chunks.push(buffer);
  }
  if (!size) return undefined;
  return JSON.parse(Buffer.concat(chunks).toString('utf8')) as unknown;
}

async function handle(
  request: IncomingMessage,
  response: ServerResponse,
): Promise<void> {
  const url = new URL(
    request.url ?? '/',
    `http://${request.headers.host ?? 'localhost'}`,
  );
  if (request.method === 'GET' && url.pathname === '/health')
    return send(response, 200, { status: 'ok' });
  const parts = url.pathname.split('/').filter(Boolean);
  if (parts[0] !== 'api' || parts[1] !== 'projects')
    return send(response, 404, { error: 'Route not found.' });
  const store = await readStore();
  if (request.method === 'GET' && parts.length === 2)
    return send(response, 200, {
      projects: Object.values(store).map(
        ({ id, title, archived, revisions }) => ({
          id,
          title,
          archived,
          revisionCount: revisions.length,
        }),
      ),
    });
  if (request.method === 'POST' && parts.length === 2) {
    const project = { ...createProjectDraft(), id: `project-${randomUUID()}` };
    const input = await readBody(request);
    if (
      input &&
      typeof input === 'object' &&
      typeof (input as { title?: unknown }).title === 'string'
    )
      Object.assign(project, {
        title: (input as { title: string }).title.trim(),
      });
    store[project.id] = project;
    await writeStore(store);
    return send(response, 201, project);
  }
  const projectId = parts[2];
  if (!projectId || !store[projectId])
    return send(response, 404, { error: 'Project not found.' });
  const project = store[projectId];
  if (request.method === 'GET' && parts.length === 3)
    return send(response, 200, project);
  if (
    request.method === 'GET' &&
    parts.length === 5 &&
    parts[3] === 'export' &&
    parts[4] === 'markdown'
  )
    return sendText(
      response,
      200,
      serializeMarkdown(project),
      'text/markdown; charset=utf-8',
    );
  if (
    request.method === 'POST' &&
    parts.length === 4 &&
    parts[3] === 'export' &&
    (url.searchParams.get('format') === 'pdf' ||
      url.searchParams.get('format') === 'docx')
  ) {
    const format = url.searchParams.get('format') as ExportFormat;
    const input = await readBody(request);
    const revisionId =
      input &&
      typeof input === 'object' &&
      typeof (input as { revisionId?: unknown }).revisionId === 'string'
        ? (input as { revisionId: string }).revisionId
        : undefined;
    const revision = revisionId
      ? project.revisions.find((item) => item.id === revisionId)
      : undefined;
    if (revisionId && !revision)
      return send(response, 404, { error: 'Revision not found.' });
    const output = await convertMarkdown(
      revision?.markdown ?? serializeMarkdown(project),
      format,
    );
    response.writeHead(200, {
      'content-type':
        format === 'pdf'
          ? 'application/pdf'
          : 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'content-disposition': `attachment; filename="srs-specification.${format}"`,
    });
    response.end(output);
    return;
  }
  if (
    request.method === 'POST' &&
    parts.length === 4 &&
    parts[3] === 'revisions'
  ) {
    const input = await readBody(request);
    const label =
      input &&
      typeof input === 'object' &&
      typeof (input as { label?: unknown }).label === 'string'
        ? (input as { label: string }).label
        : `Revision ${project.revisions.length + 1}`;
    const revision = createRevision(project, label);
    const updated = { ...project, revisions: [...project.revisions, revision] };
    store[project.id] = updated;
    await writeStore(store);
    return send(response, 201, revision);
  }
  if (request.method === 'PUT' && parts.length === 3) {
    const input = await readBody(request);
    if (!isProject(input) || input.id !== project.id)
      return send(response, 400, {
        error:
          'Body must contain the existing project ID and required collections.',
      });
    const errors = validateProject(input).filter(
      ({ severity }) => severity === 'error',
    );
    if (errors.length)
      return send(response, 422, {
        error: 'Project validation failed.',
        findings: errors,
      });
    const submittedInternalIds = new Set(
      input.requirements.map((requirement) => requirement.internalId),
    );
    const removedInternalIds = project.requirements
      .map((requirement) => requirement.internalId)
      .filter((internalId) => !submittedInternalIds.has(internalId));
    if (removedInternalIds.length)
      return send(response, 422, {
        error: 'Requirement internal IDs are immutable.',
        internalIds: removedInternalIds,
      });
    store[project.id] = input;
    await writeStore(store);
    return send(response, 200, input);
  }
  return send(response, 405, { error: 'Method not allowed.' });
}

createServer((request, response) => {
  void handle(request, response).catch((error: unknown) =>
    send(response, error instanceof ConversionError ? 503 : 400, {
      error: error instanceof Error ? error.message : 'Request failed.',
    }),
  );
}).listen(port, '127.0.0.1', () =>
  console.log(`SRS API listening on http://127.0.0.1:${port}`),
);
