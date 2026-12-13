import assert from 'node:assert/strict';
import test from 'node:test';
import {
  createProjectDraft,
  detectRequirementCycles,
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
        verificationRecordIds: [],
        needIds: [],
        relatedRequirementIds: [],
      } satisfies Requirement,
    ],
  };
  const findings = validateProject(project);
  assert.ok(
    findings.some(
      ({ ruleId, location }) =>
        ruleId === 'REQ-VERIFICATION' && location === 'REQ-001',
    ),
  );
  assert.ok(
    findings.some(
      ({ ruleId, location }) =>
        ruleId === 'REQ-ACCEPTANCE' && location === 'REQ-001',
    ),
  );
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

test('detects hierarchical requirement cycles', () => {
  const first = {
    id: 'REQ-001',
    title: 'First',
    statement: 'A',
    type: 'functional',
    rationale: '',
    source: 'need',
    priority: 'must',
    status: 'draft',
    acceptanceCriteria: 'A',
    needIds: [],
    relatedRequirementIds: ['REQ-002'],
    verificationRecordIds: [],
  } satisfies Requirement;
  const second = {
    ...first,
    id: 'REQ-002',
    title: 'Second',
    relatedRequirementIds: ['REQ-001'],
  } satisfies Requirement;
  assert.deepEqual(detectRequirementCycles([first, second]), [
    ['REQ-001', 'REQ-002', 'REQ-001'],
  ]);
});

test('keeps a waived finding visible and records its rule version', () => {
  const draft = createProjectDraft();
  const requirement = {
    id: 'REQ-001',
    title: 'Login',
    statement: 'The system shall authenticate users.',
    type: 'functional',
    rationale: '',
    source: '',
    priority: 'must',
    status: 'draft',
    acceptanceCriteria: 'A user can log in.',
    needIds: [],
    relatedRequirementIds: [],
    verificationRecordIds: [],
  } satisfies Requirement;
  const findings = validateProject({
    ...draft,
    requirements: [requirement],
    waivers: [
      {
        id: 'waiver-1',
        ruleId: 'REQ-SOURCE',
        location: 'REQ-001',
        rationale: 'Source is maintained in an external ticket.',
      },
    ],
  });
  const sourceFinding = findings.find(({ ruleId }) => ruleId === 'REQ-SOURCE');
  assert.equal(sourceFinding?.waived, true);
  assert.equal(sourceFinding?.ruleVersion, '1.0.0');
});
