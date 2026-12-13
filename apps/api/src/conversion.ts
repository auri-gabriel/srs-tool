import { mkdtemp, rm, writeFile, readFile } from 'node:fs/promises';
import { spawn } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

export type ExportFormat = 'pdf' | 'docx';

export class ConversionError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ConversionError';
  }
}

export async function convertMarkdown(
  markdown: string,
  format: ExportFormat,
): Promise<Buffer> {
  const directory = await mkdtemp(join(tmpdir(), 'srs-pandoc-'));
  const inputPath = join(directory, 'document.md');
  const outputPath = join(directory, `document.${format}`);
  try {
    await writeFile(inputPath, markdown, 'utf8');
    const args = [
      '--from',
      'gfm',
      '--standalone',
      '--output',
      outputPath,
      inputPath,
    ];
    await new Promise<void>((resolve, reject) => {
      const child = spawn('pandoc', args, {
        cwd: directory,
        stdio: ['ignore', 'ignore', 'pipe'],
        timeout: 30_000,
      });
      let stderr = '';
      child.stderr.on('data', (chunk: Buffer) => {
        stderr += chunk.toString('utf8');
      });
      child.once('error', () =>
        reject(new ConversionError('Pandoc is not available on the server.')),
      );
      child.once('close', (code) =>
        code === 0
          ? resolve()
          : reject(
              new ConversionError(
                `Pandoc conversion failed${stderr.trim() ? `: ${stderr.trim()}` : '.'}`,
              ),
            ),
      );
    });
    return await readFile(outputPath);
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
}
