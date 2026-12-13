export type ProjectDraft = {
  readonly title: string;
  readonly scope: string;
  readonly stakeholders: readonly string[];
  readonly glossary: readonly string[];
};

export function createProjectDraft(): ProjectDraft {
  return {
    title: 'Untitled SRS project',
    scope: '',
    stakeholders: [],
    glossary: [],
  };
}
