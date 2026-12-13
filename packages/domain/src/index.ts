export type RequirementType = 'functional' | 'quality' | 'constraint';
export type RequirementStatus = 'draft' | 'review' | 'approved' | 'rejected';
export type Priority = 'must' | 'should' | 'could';
export type VerificationMethod =
  'test' | 'inspection' | 'analysis' | 'demonstration';
export type VerificationStatus = 'planned' | 'passed' | 'failed' | 'blocked';
export type ReviewDecisionValue = 'accepted' | 'rejected' | 'needs-change';
export type ProjectLanguage = 'en' | 'pt-BR';

export type VerificationRecord = {
  readonly id: string;
  readonly title: string;
  readonly method: VerificationMethod;
  readonly evidence: string;
  readonly status: VerificationStatus;
};
export type ReviewDecision = {
  readonly id: string;
  readonly requirementId?: string;
  readonly reviewer: string;
  readonly decision: ReviewDecisionValue;
  readonly rationale: string;
  readonly createdAt: string;
};
export type RuleWaiver = {
  readonly id: string;
  readonly ruleId: string;
  readonly location: string;
  readonly rationale: string;
};

export type Section = {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly order: number;
};
export type StakeholderNeed = {
  readonly id: string;
  readonly statement: string;
  readonly source: string;
};
export type Requirement = {
  readonly internalId: string;
  readonly id: string;
  readonly title: string;
  readonly statement: string;
  readonly type: RequirementType;
  readonly rationale: string;
  readonly source: string;
  readonly priority: Priority;
  readonly status: RequirementStatus;
  readonly acceptanceCriteria: string;
  readonly verificationMethod?: VerificationMethod;
  readonly verificationRecordIds: readonly string[];
  readonly needIds: readonly string[];
  readonly relatedRequirementIds: readonly string[];
};
export type Revision = {
  readonly id: string;
  readonly createdAt: string;
  readonly label: string;
  readonly markdown: string;
};
export type Project = {
  readonly id: string;
  readonly language: ProjectLanguage;
  readonly title: string;
  readonly scope: string;
  readonly archived: boolean;
  readonly stakeholders: readonly string[];
  readonly glossary: readonly string[];
  readonly sections: readonly Section[];
  readonly needs: readonly StakeholderNeed[];
  readonly requirements: readonly Requirement[];
  readonly verificationRecords: readonly VerificationRecord[];
  readonly reviewDecisions: readonly ReviewDecision[];
  readonly waivers: readonly RuleWaiver[];
  readonly revisions: readonly Revision[];
};
export type ValidationRule = {
  readonly id: string;
  readonly version: string;
  readonly severity: ValidationFinding['severity'];
  readonly explanation: string;
  readonly suggestion: string;
};
export type ValidationFinding = {
  readonly id: string;
  readonly ruleId: string;
  readonly ruleVersion: string;
  readonly severity: 'error' | 'warning' | 'advisory';
  readonly message: string;
  readonly location: string;
  readonly suggestion: string;
  readonly waived: boolean;
};

export const validationRules: readonly ValidationRule[] = [
  {
    id: 'REQ-CONTENT',
    version: '1.0.0',
    severity: 'error',
    explanation: 'Requirements need a title and a statement.',
    suggestion: 'Complete both fields.',
  },
  {
    id: 'REQ-SOURCE',
    version: '1.0.0',
    severity: 'warning',
    explanation: 'Requirements need a source.',
    suggestion: 'Record the supporting stakeholder, contract, or decision.',
  },
  {
    id: 'REQ-ACCEPTANCE',
    version: '1.0.0',
    severity: 'warning',
    explanation: 'Requirements need observable acceptance criteria.',
    suggestion: 'Describe observable conditions for acceptance.',
  },
  {
    id: 'REQ-VERIFICATION',
    version: '1.0.0',
    severity: 'error',
    explanation: 'Requirements need a verification method.',
    suggestion: 'Select test, inspection, analysis, or demonstration.',
  },
  {
    id: 'LINK-DANGLING',
    version: '1.0.0',
    severity: 'error',
    explanation: 'Links must point to existing records.',
    suggestion: 'Remove the link or restore the target record.',
  },
  {
    id: 'LINK-CYCLE',
    version: '1.0.0',
    severity: 'error',
    explanation: 'Hierarchical requirement links must not contain cycles.',
    suggestion: 'Remove one link in the cycle.',
  },
];

export function createProjectDraft(): Project {
  return {
    id: 'project-local',
    language: 'en',
    title: 'Untitled SRS project',
    scope: '',
    archived: false,
    stakeholders: [],
    glossary: [],
    needs: [],
    requirements: [],
    verificationRecords: [],
    reviewDecisions: [],
    waivers: [],
    revisions: [],
    sections: [
      'Introduction',
      'System context and stakeholders',
      'Functional requirements',
      'Quality requirements',
      'Verification and traceability',
    ].map((title, index) => ({
      id: `section-${index + 1}`,
      title,
      description: '',
      order: index + 1,
    })),
  };
}

export function createExampleProject(
  language: ProjectLanguage = 'en',
): Project {
  const draft = { ...createProjectDraft(), language };
  const needs = [
    {
      id: 'NEED-001',
      statement:
        'An engineer needs to maintain all product requirements in one structured document.',
      source: 'Product purpose',
    },
    {
      id: 'NEED-002',
      statement:
        'A reviewer needs to identify incomplete, inconsistent, or weak requirements.',
      source: 'Review workflow',
    },
    {
      id: 'NEED-003',
      statement:
        'A stakeholder needs traceability from a business need to verification evidence.',
      source: 'Traceability workflow',
    },
    {
      id: 'NEED-004',
      statement:
        'A project owner needs reliable exports and recoverable document history.',
      source: 'Operational quality requirement',
    },
    {
      id: 'NEED-005',
      statement:
        'A user needs a safe and accessible local authoring experience.',
      source: 'Interaction and security quality requirement',
    },
  ] as const;
  const requirementSpecs = [
    {
      id: 'FR-001',
      title: 'Manage SRS projects',
      statement:
        'The system shall allow a user to create, edit, archive, and list SRS projects with a title, scope, stakeholders, and glossary.',
      type: 'functional',
      rationale: 'Project context is the foundation of an SRS.',
      priority: 'must',
      needIds: ['NEED-001'],
      verificationMethod: 'test',
    },
    {
      id: 'FR-002',
      title: 'Manage ordered sections',
      statement:
        'The system shall allow a user to create and edit ordered document sections using a configurable SRS profile.',
      type: 'functional',
      rationale: 'Different projects require different document profiles.',
      priority: 'must',
      needIds: ['NEED-001'],
      verificationMethod: 'test',
    },
    {
      id: 'FR-003',
      title: 'Manage requirements',
      statement:
        'The system shall manage requirements with immutable internal IDs, stable human-readable IDs, title, statement, type, rationale, source, priority, status, acceptance criteria, and verification method.',
      type: 'functional',
      rationale:
        'Complete requirement records support review and implementation.',
      priority: 'must',
      needIds: ['NEED-001'],
      verificationMethod: 'inspection',
    },
    {
      id: 'FR-004',
      title: 'Maintain trace links',
      statement:
        'The system shall link requirements to stakeholder needs, other requirements, and verification records and shall detect dangling links and hierarchical cycles.',
      type: 'functional',
      rationale: 'Invalid links reduce trust in traceability.',
      priority: 'must',
      needIds: ['NEED-002', 'NEED-003'],
      verificationMethod: 'test',
    },
    {
      id: 'FR-005',
      title: 'Display traceability coverage',
      statement:
        'The system shall display a traceability matrix and identify missing coverage.',
      type: 'functional',
      rationale: 'Reviewers need a direct view of coverage gaps.',
      priority: 'must',
      needIds: ['NEED-003'],
      verificationMethod: 'inspection',
    },
    {
      id: 'FR-006',
      title: 'Run versioned validation rules',
      statement:
        'The system shall run versioned writing and structural checks with a rule ID, severity, explanation, location, and suggested correction without rewriting requirements.',
      type: 'functional',
      rationale:
        'Automated checks should support decisions without changing source content.',
      priority: 'must',
      needIds: ['NEED-002'],
      verificationMethod: 'test',
    },
    {
      id: 'FR-007',
      title: 'Record human review',
      statement:
        'The system shall record human review decisions, rationale, and rule waivers.',
      type: 'functional',
      rationale: 'Human judgment and exceptions must remain auditable.',
      priority: 'must',
      needIds: ['NEED-002'],
      verificationMethod: 'inspection',
    },
    {
      id: 'FR-008',
      title: 'Export deterministic Markdown',
      statement:
        'The system shall export a complete SRS as deterministic UTF-8 Markdown with tables, stable anchors, and traceability information.',
      type: 'functional',
      rationale: 'Users need a reproducible, reviewable document format.',
      priority: 'must',
      needIds: ['NEED-003', 'NEED-004'],
      verificationMethod: 'test',
    },
    {
      id: 'FR-009',
      title: 'Convert document formats',
      statement:
        'The system shall convert the same Markdown snapshot to PDF and DOCX using Pandoc and shall report conversion failures clearly.',
      type: 'functional',
      rationale: 'Stakeholders require common document formats.',
      priority: 'should',
      needIds: ['NEED-004'],
      verificationMethod: 'test',
    },
    {
      id: 'FR-010',
      title: 'Save revision snapshots',
      statement:
        'The system shall save immutable revision snapshots and export any saved revision.',
      type: 'functional',
      rationale: 'Review history must remain reproducible.',
      priority: 'must',
      needIds: ['NEED-004'],
      verificationMethod: 'test',
    },
    {
      id: 'QR-001',
      title: 'Preserve data across restarts',
      statement:
        'The system shall preserve project data across application restarts using migrations and documented backup and restore procedures.',
      type: 'quality',
      rationale: 'Authoring data must remain recoverable.',
      priority: 'must',
      needIds: ['NEED-004'],
      verificationMethod: 'test',
    },
    {
      id: 'QR-002',
      title: 'Support accessible interaction',
      statement:
        'The system shall provide keyboard navigation, labelled inputs, visible focus, and accessible validation feedback.',
      type: 'quality',
      rationale:
        'Users with different interaction needs must be able to author and review.',
      priority: 'must',
      needIds: ['NEED-005'],
      verificationMethod: 'inspection',
    },
    {
      id: 'QR-003',
      title: 'Protect untrusted content',
      statement:
        'The system shall reject invalid inputs and escape untrusted content when it is displayed or exported.',
      type: 'quality',
      rationale:
        'Project content is user-controlled and must not create an injection path.',
      priority: 'must',
      needIds: ['NEED-005'],
      verificationMethod: 'test',
    },
    {
      id: 'QR-004',
      title: 'Keep exports reproducible',
      statement:
        'The system shall produce byte-identical Markdown for identical snapshots and export settings.',
      type: 'quality',
      rationale: 'Reproducible exports support review and change control.',
      priority: 'must',
      needIds: ['NEED-004'],
      verificationMethod: 'test',
    },
    {
      id: 'CR-001',
      title: 'Avoid unsupported compliance claims',
      statement:
        'The system shall not label a document certified or compliant solely because automated checks pass.',
      type: 'constraint',
      rationale: 'Automated findings are not formal certification.',
      priority: 'must',
      needIds: ['NEED-002'],
      verificationMethod: 'inspection',
    },
    {
      id: 'FR-011',
      title: 'Provide form help',
      statement:
        'The system shall provide help information for users who are not experienced in writing requirements.',
      type: 'functional',
      rationale: 'Clear guidance reduces avoidable authoring errors.',
      priority: 'must',
      needIds: ['NEED-005'],
      verificationMethod: 'inspection',
    },
    {
      id: 'CR-002',
      title: 'Use Simplified Technical English',
      statement: 'The tool shall use Simplified Technical English.',
      type: 'constraint',
      rationale: 'The tool shall be easy to understand.',
      priority: 'must',
      needIds: ['NEED-005'],
      verificationMethod: 'inspection',
    },
    {
      id: 'FR-013',
      title: 'Point validation errors to fixes',
      statement:
        'The system should direct validation errors to the field that needs correction.',
      type: 'functional',
      rationale:
        'Direct actions reduce the time needed to correct a requirement.',
      priority: 'must',
      needIds: ['NEED-002'],
      verificationMethod: 'test',
    },
  ] as const;
  const requirements = requirementSpecs.map((spec, index) => ({
    ...spec,
    internalId: `example-internal-${String(index + 1).padStart(3, '0')}`,
    source: `Product specification · ${spec.id}`,
    status: 'review' as const,
    acceptanceCriteria: `A review confirms that ${spec.title.toLowerCase()} behaves as stated and that its evidence is recorded.`,
    verificationRecordIds: [`VER-${String(index + 1).padStart(3, '0')}`],
    relatedRequirementIds:
      index > 0 ? [requirementSpecs[index - 1]?.id ?? ''] : [],
  }));
  return {
    ...draft,
    id: 'project-example-srs-tool',
    title: 'SRS Tool Product Requirements',
    scope:
      'A local-first application for authoring, reviewing, tracing, and exporting structured software requirements specifications.',
    stakeholders: [
      'Requirements engineer',
      'Software reviewer',
      'Project stakeholder',
      'Application maintainer',
    ],
    glossary: [
      'SRS — Software Requirements Specification',
      'Traceability — A link between a need, requirement, and verification record',
      'FR — Functional requirement',
      'QR — Quality requirement',
      'CR — Constraint requirement',
    ],
    sections: draft.sections.map((section) => ({
      ...section,
      description:
        {
          'section-1':
            'State the purpose, scope, definitions, and references for the specification.',
          'section-2': 'Describe stakeholders and the system context.',
          'section-3':
            'List functional capabilities as verifiable requirements.',
          'section-4': 'List measurable quality requirements and constraints.',
          'section-5':
            'Show coverage from stakeholder needs to verification evidence.',
        }[section.id] ?? section.description,
    })),
    needs,
    verificationRecords: requirements.map((requirement, index) => ({
      id: `VER-${String(index + 1).padStart(3, '0')}`,
      title: `Verify ${requirement.id}: ${requirement.title}`,
      method: requirement.verificationMethod,
      evidence: `Execute the acceptance criteria for ${requirement.id} and record the evidence.`,
      status: 'planned' as const,
    })),
    requirements,
    reviewDecisions: [
      {
        id: 'REVIEW-001',
        requirementId: 'FR-001',
        reviewer: 'Example reviewer',
        decision: 'accepted',
        rationale: 'The requirement is specific and testable.',
        createdAt: '2026-01-01T00:00:00.000Z',
      },
    ],
  };
}

export function requirementIdPrefix(type: RequirementType): string {
  switch (type) {
    case 'functional':
      return 'FR';
    case 'quality':
      return 'QR';
    case 'constraint':
      return 'CR';
  }
}

export function nextRequirementId(
  requirements: readonly Requirement[],
  type: RequirementType,
): string {
  const prefix = requirementIdPrefix(type);
  const numbers = requirements
    .map(({ id }) => new RegExp(`^${prefix}-(\\d+)$`).exec(id)?.[1])
    .filter((value): value is string => value !== undefined)
    .map(Number);
  return `${prefix}-${String(Math.max(0, ...numbers) + 1).padStart(3, '0')}`;
}

export function changeRequirementType(
  project: Project,
  requirementId: string,
  type: RequirementType,
): Project {
  const requirement = project.requirements.find(
    ({ id }) => id === requirementId,
  );
  if (!requirement || requirement.type === type) return project;

  const nextId = nextRequirementId(
    project.requirements.filter(({ id }) => id !== requirementId),
    type,
  );
  const replaceId = (id: string) => (id === requirementId ? nextId : id);

  return {
    ...project,
    requirements: project.requirements.map((item) => ({
      ...item,
      ...(item.id === requirementId ? { id: nextId, type } : {}),
      relatedRequirementIds: item.relatedRequirementIds.map(replaceId),
    })),
    reviewDecisions: project.reviewDecisions.map((decision) =>
      decision.requirementId === requirementId
        ? { ...decision, requirementId: nextId }
        : decision,
    ),
    waivers: project.waivers.map((waiver) =>
      waiver.location === requirementId
        ? { ...waiver, location: nextId }
        : waiver,
    ),
  };
}

export function removeRequirement(
  project: Project,
  requirementId: string,
): Project {
  return {
    ...project,
    requirements: project.requirements
      .filter((requirement) => requirement.id !== requirementId)
      .map((requirement) => ({
        ...requirement,
        relatedRequirementIds: requirement.relatedRequirementIds.filter(
          (id) => id !== requirementId,
        ),
      })),
    reviewDecisions: project.reviewDecisions.map((decision) =>
      decision.requirementId === requirementId
        ? { ...decision, requirementId: undefined }
        : decision,
    ),
    waivers: project.waivers.filter(
      (waiver) => waiver.location !== requirementId,
    ),
  };
}

export function detectRequirementCycles(
  requirements: readonly Requirement[],
): readonly (readonly string[])[] {
  const links = new Map(
    requirements.map((item) => [item.id, item.relatedRequirementIds]),
  );
  const cycles: string[][] = [];
  const visited = new Set<string>();
  const active = new Set<string>();
  const path: string[] = [];
  const visit = (id: string) => {
    if (active.has(id)) {
      const start = path.indexOf(id);
      if (start >= 0) cycles.push([...path.slice(start), id]);
      return;
    }
    if (visited.has(id)) return;
    active.add(id);
    path.push(id);
    (links.get(id) ?? []).forEach(visit);
    path.pop();
    active.delete(id);
    visited.add(id);
  };
  requirements.forEach(({ id }) => visit(id));
  return cycles;
}

export function validateProject(
  project: Project,
): readonly ValidationFinding[] {
  const findings: ValidationFinding[] = [];
  const requirementIds = new Set(project.requirements.map(({ id }) => id));
  const needIds = new Set(project.needs.map(({ id }) => id));
  const addFinding = (ruleId: string, message: string, location: string) => {
    const rule =
      validationRules.find((item) => item.id === ruleId) ?? validationRules[0];
    if (!rule) return;
    const waived = project.waivers.some(
      (item) => item.ruleId === ruleId && item.location === location,
    );
    findings.push({
      id: `${ruleId}-${location}`,
      ruleId,
      ruleVersion: rule.version,
      severity: rule.severity,
      message,
      location,
      suggestion: rule.suggestion,
      waived,
    });
  };
  if (!project.title.trim())
    addFinding('REQ-CONTENT', 'Project title is required.', 'Project');
  const seenRequirementIds = new Set<string>();
  const seenInternalIds = new Set<string>();
  project.requirements.forEach((requirement) => {
    const location = requirement.id;
    if (seenRequirementIds.has(location))
      addFinding(
        'LINK-DANGLING',
        `Requirement ID ${location} is duplicated.`,
        location,
      );
    seenRequirementIds.add(location);
    if (!requirement.internalId || seenInternalIds.has(requirement.internalId))
      addFinding(
        'LINK-DANGLING',
        `Requirement internal ID is missing or duplicated at ${location}.`,
        location,
      );
    seenInternalIds.add(requirement.internalId);
    if (!requirement.title.trim() || !requirement.statement.trim())
      addFinding(
        'REQ-CONTENT',
        'Requirement title and statement are required.',
        location,
      );
    if (!requirement.source.trim())
      addFinding('REQ-SOURCE', 'Requirement has no source.', location);
    if (!requirement.acceptanceCriteria.trim())
      addFinding(
        'REQ-ACCEPTANCE',
        'Requirement has no acceptance criteria.',
        location,
      );
    if (!requirement.verificationMethod)
      addFinding(
        'REQ-VERIFICATION',
        'Verification method is missing.',
        location,
      );
    requirement.needIds.forEach((id) => {
      if (!needIds.has(id))
        addFinding(
          'LINK-DANGLING',
          `Linked stakeholder need ${id} does not exist.`,
          location,
        );
    });
    requirement.relatedRequirementIds.forEach((id) => {
      if (!requirementIds.has(id))
        addFinding(
          'LINK-DANGLING',
          `Linked requirement ${id} does not exist.`,
          location,
        );
    });
    (requirement.verificationRecordIds ?? []).forEach((id) => {
      if (!project.verificationRecords.some((record) => record.id === id))
        addFinding(
          'LINK-DANGLING',
          `Verification record ${id} does not exist.`,
          location,
        );
    });
  });
  detectRequirementCycles(project.requirements).forEach((cycle) =>
    addFinding(
      'LINK-CYCLE',
      `Requirement relationship cycle detected: ${cycle.join(' → ')}.`,
      cycle[0] ?? 'Requirements',
    ),
  );
  return findings;
}

function anchor(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function markdownText(value: string): string {
  return value.replace(/[\\`*_{}\[\]<>|]/g, '\\$&').replace(/\r?\n/g, '<br>');
}

export function serializeMarkdown(project: Project): string {
  const sections = [...project.sections].sort((a, b) => a.order - b.order);
  const lines = [
    `# ${markdownText(project.title.trim() || 'Untitled SRS project')}`,
    '',
    `## Scope {#${anchor('scope')}}`,
    '',
    markdownText(project.scope.trim()) || '_No scope recorded._',
    '',
  ];
  if (project.stakeholders.length)
    lines.push(
      '## Stakeholders',
      '',
      ...project.stakeholders.map((item) => `- ${markdownText(item.trim())}`),
      '',
    );
  if (project.glossary.length)
    lines.push(
      '## Glossary',
      '',
      ...project.glossary.map((item) => `- ${markdownText(item.trim())}`),
      '',
    );
  if (project.needs.length)
    lines.push(
      '## Stakeholder needs',
      '',
      '| ID | Need | Source |',
      '| --- | --- | --- |',
      ...project.needs.map(
        (need) =>
          `| ${markdownText(need.id)} | ${markdownText(need.statement.trim())} | ${markdownText(need.source.trim() || 'Not recorded')} |`,
      ),
      '',
    );
  sections.forEach((section) =>
    lines.push(
      `## ${markdownText(section.title.trim())} {#${anchor(section.id) || section.id}}`,
      '',
      markdownText(section.description.trim()) || '_No content recorded._',
      '',
    ),
  );
  lines.push('## Requirements', '');
  project.requirements.forEach((requirement) =>
    lines.push(
      `### ${markdownText(requirement.id)}: ${markdownText(requirement.title.trim())} {#${anchor(requirement.id)}}`,
      '',
      `**Statement:** ${markdownText(requirement.statement.trim())}`,
      '',
      `- Internal ID: ${markdownText(requirement.internalId)}`,
      `- Type: ${markdownText(requirement.type)}`,
      `- Priority: ${markdownText(requirement.priority)}`,
      `- Status: ${markdownText(requirement.status)}`,
      `- Source: ${markdownText(requirement.source.trim() || 'Not recorded')}`,
      `- Rationale: ${markdownText(requirement.rationale.trim() || 'Not recorded')}`,
      `- Verification: ${markdownText(requirement.verificationMethod ?? 'Missing')}`,
      `- Verification records: ${markdownText(requirement.verificationRecordIds.join(', ') || 'None')}`,
      `- Related requirements: ${markdownText(requirement.relatedRequirementIds.join(', ') || 'None')}`,
      `- Acceptance criteria: ${markdownText(requirement.acceptanceCriteria.trim() || 'Not recorded')}`,
      '',
    ),
  );
  lines.push(
    '## Traceability matrix',
    '',
    '| Requirement | Stakeholder needs | Verification |',
    '| --- | --- | --- |',
    ...project.requirements.map(
      (r) =>
        `| [${markdownText(r.id)}](#${anchor(r.id)}) | ${markdownText(r.needIds.join(', ') || 'Missing')} | ${markdownText(r.verificationMethod ?? 'Missing')} |`,
    ),
    '',
  );
  if (project.verificationRecords.length) {
    lines.push(
      '## Verification records',
      '',
      '| ID | Title | Method | Status | Evidence |',
      '| --- | --- | --- | --- | --- |',
      ...project.verificationRecords.map(
        (record) =>
          `| ${markdownText(record.id)} | ${markdownText(record.title.trim())} | ${markdownText(record.method)} | ${markdownText(record.status)} | ${markdownText(record.evidence.trim() || 'Not recorded')} |`,
      ),
      '',
    );
  }
  if (project.reviewDecisions.length) {
    lines.push(
      '## Review decisions',
      '',
      ...project.reviewDecisions.map(
        (decision) =>
          `- ${markdownText(decision.decision)}: ${markdownText(decision.requirementId ?? 'Project')} — ${markdownText(decision.rationale.trim() || 'No rationale recorded.')} (Reviewer: ${markdownText(decision.reviewer.trim() || 'Not recorded')}; Date: ${markdownText(decision.createdAt)})`,
      ),
      '',
    );
  }
  return `${lines
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()}\n`;
}

export function createRevision(
  project: Project,
  label: string,
  createdAt = new Date().toISOString(),
): Revision {
  return {
    id: `revision-${createdAt}`,
    createdAt,
    label: label.trim() || 'Saved revision',
    markdown: serializeMarkdown(project),
  };
}
