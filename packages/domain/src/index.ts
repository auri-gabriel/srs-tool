export type RequirementType = 'functional' | 'quality' | 'constraint';
export type RequirementStatus = 'draft' | 'review' | 'approved' | 'rejected';
export type Priority = 'must' | 'should' | 'could';
export type VerificationMethod =
  'test' | 'inspection' | 'analysis' | 'demonstration';
export type VerificationStatus = 'planned' | 'passed' | 'failed' | 'blocked';
export type ReviewDecisionValue = 'accepted' | 'rejected' | 'needs-change';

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

export function createExampleProject(): Project {
  const draft = createProjectDraft();
  return {
    ...draft,
    id: 'project-example-srs-tool',
    title: 'SRS Authoring Tool',
    scope:
      'A local-first application for authoring, reviewing, tracing, and exporting structured software requirements specifications.',
    stakeholders: [
      'Requirements engineer',
      'Software reviewer',
      'Project stakeholder',
    ],
    glossary: [
      'SRS — Software Requirements Specification',
      'Traceability — A link between a need, requirement, and verification record',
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
    needs: [
      {
        id: 'NEED-001',
        statement:
          'An engineer needs to maintain requirements in one structured document.',
        source: 'Example stakeholder interview',
      },
      {
        id: 'NEED-002',
        statement:
          'A reviewer needs to identify incomplete verification coverage.',
        source: 'Example review workshop',
      },
    ],
    verificationRecords: [
      {
        id: 'VER-001',
        title: 'Project survives browser reload',
        method: 'test',
        evidence:
          'Reload the application and verify the project remains available.',
        status: 'planned',
      },
      {
        id: 'VER-002',
        title: 'Markdown export contains traceability',
        method: 'inspection',
        evidence: 'Inspect the exported Markdown for the traceability matrix.',
        status: 'planned',
      },
    ],
    requirements: [
      {
        internalId: 'example-internal-001',
        id: 'REQ-001',
        title: 'Persist project changes',
        statement:
          'The system shall preserve project changes after the browser is reloaded.',
        type: 'functional',
        rationale: 'Users must not lose authoring work.',
        source: 'NEED-001',
        priority: 'must',
        status: 'review',
        acceptanceCriteria:
          'After a reload, the project title and requirement remain unchanged.',
        verificationMethod: 'test',
        verificationRecordIds: ['VER-001'],
        needIds: ['NEED-001'],
        relatedRequirementIds: [],
      },
      {
        internalId: 'example-internal-002',
        id: 'REQ-002',
        title: 'Show missing verification',
        statement:
          'The system shall identify requirements without a verification method.',
        type: 'functional',
        rationale: 'Reviewers need to find incomplete coverage.',
        source: 'NEED-002',
        priority: 'must',
        status: 'review',
        acceptanceCriteria:
          'A requirement without a verification method appears as an error finding.',
        verificationMethod: 'inspection',
        verificationRecordIds: ['VER-002'],
        needIds: ['NEED-002'],
        relatedRequirementIds: ['REQ-001'],
      },
      {
        internalId: 'example-internal-003',
        id: 'REQ-003',
        title: 'Export traceability',
        statement:
          'The system shall include a traceability matrix in Markdown exports.',
        type: 'functional',
        rationale: 'Exported documents must retain review evidence.',
        source: 'NEED-002',
        priority: 'should',
        status: 'draft',
        acceptanceCriteria:
          'The export contains requirement, need, and verification columns.',
        verificationMethod: 'inspection',
        verificationRecordIds: ['VER-002'],
        needIds: ['NEED-002'],
        relatedRequirementIds: [],
      },
    ],
    reviewDecisions: [
      {
        id: 'REVIEW-001',
        requirementId: 'REQ-001',
        reviewer: 'Example reviewer',
        decision: 'accepted',
        rationale: 'The requirement is specific and testable.',
        createdAt: '2026-01-01T00:00:00.000Z',
      },
    ],
  };
}

export function nextRequirementId(
  requirements: readonly Requirement[],
): string {
  const numbers = requirements
    .map(({ id }) => /^REQ-(\d+)$/.exec(id)?.[1])
    .filter((value): value is string => value !== undefined)
    .map(Number);
  return `REQ-${String(Math.max(0, ...numbers) + 1).padStart(3, '0')}`;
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

export function serializeMarkdown(project: Project): string {
  const sections = [...project.sections].sort((a, b) => a.order - b.order);
  const lines = [
    `# ${project.title.trim() || 'Untitled SRS project'}`,
    '',
    `## Scope {#${anchor('scope')}}`,
    '',
    project.scope.trim() || '_No scope recorded._',
    '',
  ];
  if (project.stakeholders.length)
    lines.push(
      '## Stakeholders',
      '',
      ...project.stakeholders.map((item) => `- ${item.trim()}`),
      '',
    );
  if (project.glossary.length)
    lines.push(
      '## Glossary',
      '',
      ...project.glossary.map((item) => `- ${item.trim()}`),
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
          `| ${need.id} | ${need.statement.trim()} | ${need.source.trim() || 'Not recorded'} |`,
      ),
      '',
    );
  sections.forEach((section) =>
    lines.push(
      `## ${section.title.trim()} {#${anchor(section.id) || section.id}}`,
      '',
      section.description.trim() || '_No content recorded._',
      '',
    ),
  );
  lines.push('## Requirements', '');
  project.requirements.forEach((requirement) =>
    lines.push(
      `### ${requirement.id}: ${requirement.title.trim()} {#${anchor(requirement.id)}}`,
      '',
      `**Statement:** ${requirement.statement.trim()}`,
      '',
      `- Type: ${requirement.type}`,
      `- Priority: ${requirement.priority}`,
      `- Status: ${requirement.status}`,
      `- Source: ${requirement.source.trim() || 'Not recorded'}`,
      `- Verification: ${requirement.verificationMethod ?? 'Missing'}`,
      `- Verification records: ${requirement.verificationRecordIds.join(', ') || 'None'}`,
      `- Related requirements: ${requirement.relatedRequirementIds.join(', ') || 'None'}`,
      `- Acceptance criteria: ${requirement.acceptanceCriteria.trim() || 'Not recorded'}`,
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
        `| [${r.id}](#${anchor(r.id)}) | ${r.needIds.join(', ') || 'Missing'} | ${r.verificationMethod ?? 'Missing'} |`,
    ),
    '',
  );
  if (project.verificationRecords.length) {
    lines.push(
      '## Verification records',
      '',
      '| ID | Title | Method | Status |',
      '| --- | --- | --- | --- |',
      ...project.verificationRecords.map(
        (record) =>
          `| ${record.id} | ${record.title.trim()} | ${record.method} | ${record.status} |`,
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
          `- ${decision.decision}: ${decision.requirementId ?? 'Project'} — ${decision.rationale.trim() || 'No rationale recorded.'}`,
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
