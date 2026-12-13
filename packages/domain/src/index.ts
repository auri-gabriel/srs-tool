export type RequirementType = 'functional' | 'quality' | 'constraint';
export type RequirementStatus = 'draft' | 'review' | 'approved' | 'rejected';
export type Priority = 'must' | 'should' | 'could';
export type VerificationMethod =
  'test' | 'inspection' | 'analysis' | 'demonstration';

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
  readonly stakeholders: readonly string[];
  readonly glossary: readonly string[];
  readonly sections: readonly Section[];
  readonly needs: readonly StakeholderNeed[];
  readonly requirements: readonly Requirement[];
  readonly revisions: readonly Revision[];
};
export type ValidationFinding = {
  readonly id: string;
  readonly severity: 'error' | 'warning' | 'advisory';
  readonly message: string;
  readonly location: string;
  readonly suggestion: string;
};

export function createProjectDraft(): Project {
  return {
    id: 'project-local',
    title: 'Untitled SRS project',
    scope: '',
    stakeholders: [],
    glossary: [],
    needs: [],
    requirements: [],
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

export function nextRequirementId(
  requirements: readonly Requirement[],
): string {
  const numbers = requirements
    .map(({ id }) => /^REQ-(\d+)$/.exec(id)?.[1])
    .filter((value): value is string => value !== undefined)
    .map(Number);
  return `REQ-${String(Math.max(0, ...numbers) + 1).padStart(3, '0')}`;
}

export function validateProject(
  project: Project,
): readonly ValidationFinding[] {
  const findings: ValidationFinding[] = [];
  const requirementIds = new Set(project.requirements.map(({ id }) => id));
  const needIds = new Set(project.needs.map(({ id }) => id));
  if (!project.title.trim())
    findings.push({
      id: 'project-title',
      severity: 'error',
      message: 'Project title is required.',
      location: 'Project',
      suggestion: 'Enter a short project title.',
    });
  project.requirements.forEach((requirement) => {
    const location = requirement.id;
    if (!requirement.title.trim() || !requirement.statement.trim())
      findings.push({
        id: `${location}-content`,
        severity: 'error',
        message: 'Requirement title and statement are required.',
        location,
        suggestion: 'Complete both fields.',
      });
    if (!requirement.source.trim())
      findings.push({
        id: `${location}-source`,
        severity: 'warning',
        message: 'Requirement has no source.',
        location,
        suggestion: 'Record the supporting stakeholder, contract, or decision.',
      });
    if (!requirement.acceptanceCriteria.trim())
      findings.push({
        id: `${location}-acceptance`,
        severity: 'warning',
        message: 'Requirement has no acceptance criteria.',
        location,
        suggestion: 'Describe observable conditions for acceptance.',
      });
    if (!requirement.verificationMethod)
      findings.push({
        id: `${location}-verification`,
        severity: 'error',
        message: 'Verification method is missing.',
        location,
        suggestion: 'Select test, inspection, analysis, or demonstration.',
      });
    requirement.needIds.forEach((id) => {
      if (!needIds.has(id))
        findings.push({
          id: `${location}-need-${id}`,
          severity: 'error',
          message: `Linked stakeholder need ${id} does not exist.`,
          location,
          suggestion: 'Remove the link or restore the stakeholder need.',
        });
    });
    requirement.relatedRequirementIds.forEach((id) => {
      if (!requirementIds.has(id))
        findings.push({
          id: `${location}-related-${id}`,
          severity: 'error',
          message: `Linked requirement ${id} does not exist.`,
          location,
          suggestion: 'Remove the link or restore the requirement.',
        });
    });
  });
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
