import {
  changeRequirementType,
  nextRequirementId,
  type Project,
  type Requirement,
  type VerificationMethod,
  type VerificationStatus,
} from '@srs/domain';

export function createRequirement(project: Project): Requirement {
  return {
    internalId: crypto.randomUUID(),
    id: nextRequirementId(project.requirements, 'functional'),
    title: '',
    statement: '',
    type: 'functional',
    rationale: '',
    source: '',
    priority: 'must',
    status: 'draft',
    acceptanceCriteria: '',
    verificationRecordIds: [],
    needIds: [],
    relatedRequirementIds: [],
  };
}

export function updateRequirement(
  project: Project,
  requirementId: string,
  changes: Partial<Requirement>,
): Project {
  const currentRequirement = project.requirements.find(
    ({ id }) => id === requirementId,
  );
  if (
    changes.type &&
    currentRequirement &&
    changes.type !== currentRequirement.type
  ) {
    const { type: nextType, ...otherChanges } = changes;
    const updatedProject = {
      ...project,
      requirements: project.requirements.map((requirement) =>
        requirement.id === requirementId
          ? {
              ...requirement,
              ...otherChanges,
              internalId: requirement.internalId,
            }
          : requirement,
      ),
    };
    return changeRequirementType(updatedProject, requirementId, nextType);
  }

  const nextProject = {
    ...project,
    requirements: project.requirements.map((requirement) =>
      requirement.id === requirementId
        ? { ...requirement, ...changes, internalId: requirement.internalId }
        : requirement,
    ),
  };
  if (changes.type) {
    return changeRequirementType(nextProject, requirementId, changes.type);
  }
  return nextProject;
}

export function addStakeholderNeed(
  project: Project,
  statement: string,
): Project {
  const id = `NEED-${String(project.needs.length + 1).padStart(3, '0')}`;
  return {
    ...project,
    needs: [...project.needs, { id, statement, source: '' }],
  };
}

export function addVerificationRecord(
  project: Project,
  title: string,
): Project {
  const id = `VER-${String(project.verificationRecords.length + 1).padStart(3, '0')}`;
  return {
    ...project,
    verificationRecords: [
      ...project.verificationRecords,
      {
        id,
        title,
        method: 'test' as VerificationMethod,
        evidence: '',
        status: 'planned' as VerificationStatus,
      },
    ],
  };
}

export function addReviewDecision(project: Project): Project {
  const id = `REVIEW-${String(project.reviewDecisions.length + 1).padStart(3, '0')}`;
  return {
    ...project,
    reviewDecisions: [
      ...project.reviewDecisions,
      {
        id,
        reviewer: '',
        decision: 'needs-change',
        rationale: '',
        createdAt: new Date().toISOString(),
      },
    ],
  };
}

export function addRuleWaiver(
  project: Project,
  ruleId: string,
  location: string,
  rationale: string,
): Project {
  if (
    project.waivers.some(
      (waiver) => waiver.ruleId === ruleId && waiver.location === location,
    )
  )
    return project;
  const id = `WAIVER-${String(project.waivers.length + 1).padStart(3, '0')}`;
  return {
    ...project,
    waivers: [...project.waivers, { id, ruleId, location, rationale }],
  };
}
