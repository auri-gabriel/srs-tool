import assert from 'node:assert/strict';
import test from 'node:test';
import {
  createProjectDraft,
  createExampleProject,
  changeRequirementType,
  detectRequirementCycles,
  nextRequirementId,
  removeRequirement,
  serializeMarkdown,
  validateProject,
  type Requirement,
} from './index.ts';

test('creates an SRS project with the suggested profile sections', () => {
  const project = createProjectDraft();
  assert.equal(project.sections.length, 5);
  assert.equal(project.sections[0]?.title, 'Introduction');
});

test('creates a complete deterministic example project', () => {
  const project = createExampleProject();
  assert.equal(project.requirements.length, 17);
  assert.equal(project.needs.length, 8);
  assert.equal(project.title, 'SRS Tool — Product Requirements Specification');
  assert.match(project.requirements[0]?.internalId ?? '', /^[0-9a-f-]{36}$/);
  assert.equal(project.reviewDecisions[0]?.requirementId, undefined);
  assert.ok(project.glossary.includes('CR — Constraint requirement'));
  assert.equal(validateProject(project).length, 0);
});

test('creates the next stable human-readable requirement id', () => {
  assert.equal(
    nextRequirementId([{ id: 'FR-007' } as Requirement], 'functional'),
    'FR-008',
  );
  assert.equal(
    nextRequirementId([{ id: 'QR-005' } as Requirement], 'quality'),
    'QR-006',
  );
  assert.equal(nextRequirementId([], 'constraint'), 'CR-001');
  assert.equal(
    nextRequirementId(
      [{ id: 'FR-009' }, { id: 'QR-004' }] as Requirement[],
      'functional',
    ),
    'FR-010',
  );
});

test('uses type-specific identifiers in the example project', () => {
  const project = createExampleProject();
  assert.equal(
    project.requirements.find((item) => item.type === 'constraint')?.id,
    'CR-001',
  );
  assert.equal(
    project.requirements.find(
      (item) => item.title === 'Use Simplified Technical English',
    )?.id,
    'CR-001',
  );
});

test('renames an existing requirement when its type changes', () => {
  const project = createExampleProject();
  const source = project.requirements.find((item) => item.id === 'FR-011');
  assert.ok(source);
  const changed = changeRequirementType(project, source.id, 'constraint');
  const requirement = changed.requirements.find(
    ({ internalId }) => internalId === source.internalId,
  );
  assert.equal(requirement?.id, 'CR-003');
  assert.equal(requirement?.type, 'constraint');
});

test('reports missing verification and acceptance data', () => {
  const project = {
    ...createProjectDraft(),
    requirements: [
      {
        internalId: 'internal-1',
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

test('removes a requirement and cleans project links to it', () => {
  const project = createProjectDraft();
  const first = {
    ...project.requirements[0],
    id: 'FR-001',
    relatedRequirementIds: ['FR-002'],
  } as Requirement;
  const second = {
    ...project.requirements[0],
    id: 'FR-002',
    relatedRequirementIds: ['FR-001'],
  } as Requirement;
  const linkedProject = {
    ...project,
    requirements: [first, second],
    reviewDecisions: [
      {
        id: 'REVIEW-001',
        requirementId: 'FR-001',
        reviewer: '',
        decision: 'needs-change' as const,
        rationale: '',
        createdAt: '2026-01-01T00:00:00.000Z',
      },
    ],
    waivers: [
      {
        id: 'WAIVER-001',
        ruleId: 'REQ-SOURCE',
        location: 'FR-001',
        rationale: 'Accepted for the test.',
      },
    ],
  };
  const result = removeRequirement(linkedProject, 'FR-001');
  assert.deepEqual(
    result.requirements.map(({ id }) => id),
    ['FR-002'],
  );
  assert.deepEqual(result.requirements[0]?.relatedRequirementIds, []);
  assert.equal(result.reviewDecisions[0]?.requirementId, undefined);
  assert.deepEqual(result.waivers, []);
});

test('serializes the same project to deterministic markdown', () => {
  const project = {
    ...createProjectDraft(),
    title: 'Checkout',
    scope: 'Online purchase flow',
    needs: [
      {
        id: 'NEED-001',
        statement: 'A buyer needs a clear checkout.',
        source: 'Interview',
      },
    ],
  };
  assert.equal(serializeMarkdown(project), serializeMarkdown(project));
  assert.match(serializeMarkdown(project), /# Checkout/);
  assert.match(serializeMarkdown(project), /## Traceability matrix/);
  assert.match(serializeMarkdown(project), /A buyer needs a clear checkout/);
  assert.match(serializeMarkdown(createExampleProject()), /Internal ID/);
  assert.match(serializeMarkdown(createExampleProject()), /\| Evidence \|/);
  assert.match(
    serializeMarkdown(createExampleProject()),
    /Reviewer: Requirements review board/,
  );
});

test('escapes user content and includes requirement rationale in Markdown', () => {
  const project = {
    ...createProjectDraft(),
    title: 'Checkout | Release',
    requirements: [
      {
        ...createProjectDraft().requirements,
        internalId: 'internal-1',
        id: 'FR-001',
        title: 'Export [safe] content',
        statement: 'The system shall export content with | characters.',
        type: 'functional' as const,
        rationale: 'Developers need readable output.',
        source: 'User input',
        priority: 'must' as const,
        status: 'draft' as const,
        acceptanceCriteria: 'The output contains no broken table rows.',
        verificationRecordIds: [],
        needIds: [],
        relatedRequirementIds: [],
      },
    ],
  };
  const markdown = serializeMarkdown(project);
  assert.equal(markdown.includes('# Checkout \\| Release'), true);
  assert.equal(markdown.includes('Export \\[safe\\] content'), true);
  assert.equal(
    markdown.includes('- Rationale: Developers need readable output.'),
    true,
  );
  assert.equal(
    markdown.includes('The system shall export content with \\| characters.'),
    true,
  );
  assert.equal(
    markdown.includes('The system shall export content with | characters.'),
    false,
  );
});

test('detects hierarchical requirement cycles', () => {
  const first = {
    internalId: 'internal-1',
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
    internalId: 'internal-2',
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
    internalId: 'internal-1',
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
