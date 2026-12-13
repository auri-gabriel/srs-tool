import assert from 'node:assert/strict';
import test from 'node:test';
import {
  createProjectDraft,
  nextRequirementId,
  serializeMarkdown,
  validateProject,
  type Requirement,
} from './index.ts';

test('creates an SRS project with the suggested profile sections', () => {
  const project = createProjectDraft();
  assert.equal(project.sections.length, 5);
  assert.equal(project.sections[0]?.title, 'Introduction');
});

test('creates the next stable human-readable requirement id', () => {
  assert.equal(
    nextRequirementId([{ id: 'REQ-007' } as Requirement]),
    'REQ-008',
  );
  assert.equal(nextRequirementId([]), 'REQ-001');
});

test('reports missing verification and acceptance data', () => {
  const project = {
    ...createProjectDraft(),
    requirements: [
      {
        id: 'REQ-001',
        title: 'Login',
        statement: 'The system shall authenticate users.',
        type: 'functional',
        rationale: '',
        source: '',
        priority: 'must',
        status: 'draft',
        acceptanceCriteria: '',
        needIds: [],
        relatedRequirementIds: [],
      } satisfies Requirement,
    ],
  };
  const findings = validateProject(project);
  assert.ok(findings.some(({ id }) => id === 'REQ-001-verification'));
  assert.ok(findings.some(({ id }) => id === 'REQ-001-acceptance'));
});

test('serializes the same project to deterministic markdown', () => {
  const project = {
    ...createProjectDraft(),
    title: 'Checkout',
    scope: 'Online purchase flow',
  };
  assert.equal(serializeMarkdown(project), serializeMarkdown(project));
  assert.match(serializeMarkdown(project), /# Checkout/);
  assert.match(serializeMarkdown(project), /## Traceability matrix/);
});
