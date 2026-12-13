import { useEffect, useMemo, useState } from 'react';
import {
  createExampleProject,
  createRevision,
  removeRequirement as removeRequirementFromProject,
  serializeMarkdown,
  validateProject,
  type Project,
  type Requirement,
} from '@srs/domain';
import { useTranslation, type Language } from '../shared/i18n';
import {
  addReviewDecision as addReviewDecisionToProject,
  addRuleWaiver,
  addStakeholderNeed,
  addVerificationRecord as addVerificationRecordToProject,
  createRequirement,
  updateRequirement as updateRequirementInProject,
} from '../features/editor/editorModel';
import {
  createLocalProject,
  loadProjects,
  parseProjectFile,
  saveProjects,
  serializeProjectFile,
  upsertProject,
} from '../features/projects/projectStore';
import type {
  ProjectManagementCopy,
  ProjectTemplate,
} from '../features/projects/ProjectManagementScreen';
import type { RequirementField } from '../features/requirements/requirementFields';

export type WorkspaceView =
  | 'overview'
  | 'requirements'
  | 'traceability'
  | 'reviews'
  | 'revisions'
  | 'help';

export function useAppController() {
  const { language, setLanguage, t } = useTranslation();
  const [projects, setProjects] = useState<readonly Project[]>(loadProjects);
  const [isProjectOpen, setIsProjectOpen] = useState(false);
  const [project, setProject] = useState<Project>(
    () => projects[0] ?? createLocalProject(),
  );
  const [view, setView] = useState<WorkspaceView>('overview');
  const [selectedId, setSelectedId] = useState<string>();
  const [selectedField, setSelectedField] = useState<RequirementField>();
  const [isExportReviewOpen, setIsExportReviewOpen] = useState(false);
  const [message, setMessage] = useState(t('changesSaved'));
  const findings = useMemo(() => validateProject(project), [project]);
  const selected = project.requirements.find(({ id }) => id === selectedId);

  useEffect(() => {
    if (!isProjectOpen) return;
    setProjects((current) => {
      const nextProjects = upsertProject(current, project);
      saveProjects(nextProjects);
      return nextProjects;
    });
  }, [isProjectOpen, project]);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const updateProject = (changes: Partial<Project>) =>
    setProject((current) => ({ ...current, ...changes }));

  const updateRequirement = (changes: Partial<Requirement>) => {
    if (!selected) return;
    const nextProject = updateRequirementInProject(
      project,
      selected.id,
      changes,
    );
    const nextRequirement = nextProject.requirements.find(
      ({ internalId }) => internalId === selected.internalId,
    );
    setProject(nextProject);
    if (nextRequirement && nextRequirement.id !== selected.id) {
      setSelectedId(nextRequirement.id);
    }
  };

  const deleteRequirement = () => {
    if (!selected) return;
    setProject((current) => removeRequirementFromProject(current, selected.id));
    setSelectedId(undefined);
    setSelectedField(undefined);
    setMessage(`${t('requirementDeleted')}: ${selected.id}.`);
  };

  const openProject = (nextProject: Project) => {
    setProject(nextProject);
    setLanguage(nextProject.language);
    setSelectedId(undefined);
    setSelectedField(undefined);
    setIsProjectOpen(true);
    setView('overview');
  };

  const setProjectLanguage = (nextLanguage: Language) => {
    setLanguage(nextLanguage);
    if (isProjectOpen) {
      setProject((current) => ({ ...current, language: nextLanguage }));
    }
  };

  const addRequirement = () => {
    const requirement = createRequirement(project);
    setProject((current) => ({
      ...current,
      requirements: [...current.requirements, requirement],
    }));
    setSelectedId(requirement.id);
    setSelectedField(undefined);
    setView('requirements');
  };

  const selectRequirement = (id: string) => {
    setSelectedId(id);
    setSelectedField(undefined);
  };

  const openRequirementField = (
    requirementId: string,
    field: RequirementField,
  ) => {
    setSelectedId(requirementId);
    setSelectedField(field);
    setView('requirements');
  };

  const addNeed = () => {
    const id = `NEED-${String(project.needs.length + 1).padStart(3, '0')}`;
    setProject((current) =>
      addStakeholderNeed(current, t('newStakeholderNeed')),
    );
    return id;
  };

  const addVerificationRecord = () => {
    const id = `VER-${String(project.verificationRecords.length + 1).padStart(3, '0')}`;
    setProject((current) =>
      addVerificationRecordToProject(current, t('newVerificationRecord')),
    );
    return id;
  };

  const addReviewDecision = () => {
    const id = `REVIEW-${String(project.reviewDecisions.length + 1).padStart(3, '0')}`;
    setProject((current) => addReviewDecisionToProject(current));
    return id;
  };

  const addWaiver = (ruleId: string, location: string) => {
    const existing = project.waivers.find(
      (item) => item.ruleId === ruleId && item.location === location,
    );
    if (existing) return existing.id;
    const id = `WAIVER-${String(project.waivers.length + 1).padStart(3, '0')}`;
    setProject((current) =>
      addRuleWaiver(current, ruleId, location, 'Accepted by human review.'),
    );
    setMessage(`${t('waived')}: ${ruleId} · ${location}.`);
    return id;
  };

  const download = (content: string, filename: string, type: string) => {
    const url = URL.createObjectURL(new Blob([content], { type }));
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  };

  const requestMarkdownExport = () => setIsExportReviewOpen(true);
  const cancelMarkdownExport = () => setIsExportReviewOpen(false);
  const confirmMarkdownExport = () => {
    download(
      serializeMarkdown(project),
      'srs-specification.md',
      'text/markdown',
    );
    setIsExportReviewOpen(false);
  };

  const saveRevision = () => {
    const revision = createRevision(
      project,
      `Revision ${project.revisions.length + 1}`,
    );
    updateProject({ revisions: [...project.revisions, revision] });
    setMessage(`${t('saved')} ${revision.label}.`);
    setView('revisions');
  };

  const archiveProject = (target: Project) => {
    const nextProjects = projects.map((item) =>
      item.id === target.id ? { ...item, archived: !item.archived } : item,
    );
    setProjects(nextProjects);
    saveProjects(nextProjects);
    if (target.id === project.id) setIsProjectOpen(false);
  };

  const deleteProject = (target: Project) => {
    const nextProjects = projects.filter((item) => item.id !== target.id);
    setProjects(nextProjects);
    saveProjects(nextProjects);
    if (target.id === project.id) setIsProjectOpen(false);
    setMessage(
      `${t('projectDeleted')}: ${target.title || t('untitledProject')}.`,
    );
  };

  const exportProject = (target: Project) => {
    download(
      serializeProjectFile(target),
      `${target.id}.srs-project.json`,
      'application/json',
    );
  };

  const importProjectFile = async (file: File) => {
    try {
      const imported = parseProjectFile(await file.text());
      openProject(imported);
      setMessage(`${t('projectImported')}: ${imported.title}.`);
    } catch (error) {
      const reason = error instanceof Error ? error.message : t('importFailed');
      setMessage(`${t('importFailed')}: ${reason}`);
    }
  };

  const managementCopy: ProjectManagementCopy = {
    eyebrow: t('projectManagement'),
    title: t('projectManagement'),
    description: t('manageProjects'),
    newProject: t('newProject'),
    newProjectHelp: t('newProjectHelp'),
    projectTemplate: t('projectTemplate'),
    blankTemplate: t('blankTemplate'),
    exampleTemplate: t('exampleTemplate'),
    projectName: t('projectName'),
    projectLanguage: t('projectLanguage'),
    create: t('create'),
    cancel: t('cancel'),
    activeProjects: t('activeProjects'),
    archivedProjects: t('archivedProjects'),
    openProject: t('openProject'),
    restoreProject: t('restoreProject'),
    archiveProject: t('archiveProject'),
    exportProject: t('exportProject'),
    deleteProject: t('deleteProject'),
    confirmDeleteProject: t('confirmDeleteProject'),
    importProject: t('importProject'),
    projectFileHelp: t('projectFileHelp'),
    message,
    untitledProject: t('untitledProject'),
    noValue: t('noValue'),
    noProjects: t('noProjects'),
    requirements: t('projectRequirements'),
    revisions: t('projectRevisions'),
    archived: t('projectArchived'),
    active: t('projectActive'),
    language: t('language'),
    english: t('english'),
    portuguese: t('portuguese'),
    projectLanguageEnglish: t('english'),
    projectLanguagePortuguese: t('portuguese'),
    helpLanguage: t('helpLanguage'),
    closeHelp: t('closeHelp'),
  };

  return {
    language,
    setLanguage,
    t,
    projects,
    isProjectOpen,
    project,
    view,
    setView,
    selected,
    selectedField,
    findings,
    isExportReviewOpen,
    message,
    managementCopy,
    setIsProjectOpen,
    setSelectedId,
    selectRequirement,
    openRequirementField,
    setSelectedField,
    updateProject,
    updateRequirement,
    deleteRequirement,
    openProject,
    createProject: (
      template: ProjectTemplate,
      language: Language,
      title: string,
    ) => {
      const nextProject =
        template === 'example'
          ? {
              ...createExampleProject(language),
              id: `project-${crypto.randomUUID()}`,
            }
          : createLocalProject(language);
      openProject(
        title.trim() ? { ...nextProject, title: title.trim() } : nextProject,
      );
    },
    addRequirement,
    addNeed,
    addVerificationRecord,
    addReviewDecision,
    addWaiver,
    download,
    requestMarkdownExport,
    cancelMarkdownExport,
    confirmMarkdownExport,
    saveRevision,
    archiveProject,
    deleteProject,
    setProjectLanguage,
    exportProject,
    importProjectFile,
  };
}

export type AppController = ReturnType<typeof useAppController>;
