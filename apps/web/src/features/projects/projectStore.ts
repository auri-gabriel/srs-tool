import { createProjectDraft, type Project } from '@srs/domain';

export const projectsStorageKey = 'srs-authoring-projects-v1';
const legacyProjectStorageKey = 'srs-authoring-project-v1';

function normaliseProject(value: unknown): Project | undefined {
  if (!value || typeof value !== 'object') return undefined;
  const saved = value as Partial<Project>;
  if (
    typeof saved.id !== 'string' ||
    typeof saved.title !== 'string' ||
    !Array.isArray(saved.sections) ||
    !Array.isArray(saved.requirements)
  )
    return undefined;
  const fallback = createProjectDraft();
  return {
    ...fallback,
    ...saved,
    archived: saved.archived === true,
    needs: Array.isArray(saved.needs) ? saved.needs : [],
    verificationRecords: Array.isArray(saved.verificationRecords)
      ? saved.verificationRecords
      : [],
    reviewDecisions: Array.isArray(saved.reviewDecisions)
      ? saved.reviewDecisions
      : [],
    waivers: Array.isArray(saved.waivers) ? saved.waivers : [],
    revisions: Array.isArray(saved.revisions) ? saved.revisions : [],
    requirements: saved.requirements.map((requirement) => ({
      internalId: requirement.internalId ?? `internal-${requirement.id}`,
      ...requirement,
      verificationRecordIds: Array.isArray(requirement.verificationRecordIds)
        ? requirement.verificationRecordIds
        : [],
    })),
  };
}

export function loadProjects(): readonly Project[] {
  try {
    const stored = localStorage.getItem(projectsStorageKey);
    if (stored) {
      const parsed: unknown = JSON.parse(stored);
      if (Array.isArray(parsed))
        return parsed
          .map(normaliseProject)
          .filter((project): project is Project => project !== undefined);
    }
    const legacy = normaliseProject(
      JSON.parse(localStorage.getItem(legacyProjectStorageKey) ?? 'null'),
    );
    return legacy ? [legacy] : [];
  } catch {
    return [];
  }
}

export function saveProjects(projects: readonly Project[]): void {
  localStorage.setItem(projectsStorageKey, JSON.stringify(projects));
}

export function upsertProject(
  projects: readonly Project[],
  project: Project,
): readonly Project[] {
  const index = projects.findIndex((item) => item.id === project.id);
  if (index < 0) return [...projects, project];
  return projects.map((item) => (item.id === project.id ? project : item));
}

export function createLocalProject(): Project {
  return { ...createProjectDraft(), id: `project-${crypto.randomUUID()}` };
}
