import { StrictMode, useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  createProjectDraft,
  createExampleProject,
  createRevision,
  serializeMarkdown,
  validateProject,
  type Project,
  type Requirement,
} from '@srs/domain';
import {
  ProjectManagementScreen,
  type ProjectManagementCopy,
} from './features/projects/ProjectManagementScreen';
import {
  Requirements,
  type RequirementCopy,
} from './features/requirements/Requirements';
import { Help } from './features/help/Help';
import { Overview } from './features/overview/Overview';
import { Revisions } from './features/revisions/Revisions';
import { Reviews } from './features/reviews/Reviews';
import { Traceability } from './features/traceability/Traceability';
import { LanguageProvider, useTranslation, type Language } from './shared/i18n';
import {
  createLocalProject,
  loadProjects,
  saveProjects,
  upsertProject,
} from './features/projects/projectStore';
import {
  addReviewDecision as addReviewDecisionToProject,
  addRuleWaiver,
  addStakeholderNeed,
  addVerificationRecord as addVerificationRecordToProject,
  createRequirement,
  updateRequirement as updateRequirementInProject,
} from './features/editor/editorModel';
import './styles.css';

function App() {
  const { language, setLanguage, t } = useTranslation();
  const [projects, setProjects] = useState<readonly Project[]>(loadProjects);
  const [isProjectOpen, setIsProjectOpen] = useState(false);
  const [project, setProject] = useState<Project>(
    () => projects[0] ?? createLocalProject(),
  );
  const [view, setView] = useState<
    | 'overview'
    | 'requirements'
    | 'traceability'
    | 'reviews'
    | 'revisions'
    | 'help'
  >('overview');
  const [selectedId, setSelectedId] = useState<string>();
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
    setProject((current) =>
      updateRequirementInProject(current, selected.id, changes),
    );
  };
  const addRequirement = () => {
    const requirement = createRequirement(project);
    setProject((current) => ({
      ...current,
      requirements: [...current.requirements, requirement],
    }));
    setSelectedId(requirement.id);
    setView('requirements');
  };
  const addNeed = () => {
    setProject((current) =>
      addStakeholderNeed(current, t('newStakeholderNeed')),
    );
  };
  const addVerificationRecord = () => {
    setProject((current) =>
      addVerificationRecordToProject(current, t('newVerificationRecord')),
    );
  };
  const addReviewDecision = () => {
    setProject((current) => addReviewDecisionToProject(current));
  };
  const addWaiver = (ruleId: string, location: string) => {
    if (
      project.waivers.some(
        (item) => item.ruleId === ruleId && item.location === location,
      )
    )
      return;
    setProject((current) =>
      addRuleWaiver(current, ruleId, location, 'Accepted by human review.'),
    );
    setMessage(`${t('waived')}: ${ruleId} · ${location}.`);
  };
  const download = (content: string, filename: string, type: string) => {
    const url = URL.createObjectURL(new Blob([content], { type }));
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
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
  const openProject = (nextProject: Project) => {
    setProject(nextProject);
    setSelectedId(undefined);
    setIsProjectOpen(true);
    setView('overview');
  };
  const createProject = () => openProject(createLocalProject());
  const createExampleProjectFromManagement = () =>
    openProject(createExampleProject());
  const archiveProject = (target: Project) => {
    const nextProjects = projects.map((item) =>
      item.id === target.id ? { ...item, archived: !item.archived } : item,
    );
    setProjects(nextProjects);
    saveProjects(nextProjects);
    if (target.id === project.id) setIsProjectOpen(false);
  };
  const managementCopy: ProjectManagementCopy = {
    eyebrow: t('projectManagement'),
    title: t('projectManagement'),
    description: t('manageProjects'),
    newProject: t('newProject'),
    exampleProject: t('createExampleProject'),
    activeProjects: t('activeProjects'),
    archivedProjects: t('archivedProjects'),
    openProject: t('openProject'),
    restoreProject: t('restoreProject'),
    archiveProject: t('archiveProject'),
    noProjects: t('noProjects'),
    requirements: t('projectRequirements'),
    revisions: t('projectRevisions'),
    archived: t('projectArchived'),
    active: t('projectActive'),
    language: t('language'),
    english: t('english'),
    portuguese: t('portuguese'),
  };
  if (!isProjectOpen) {
    return (
      <ProjectManagementScreen
        projects={projects}
        copy={managementCopy}
        language={language}
        onLanguageChange={setLanguage}
        onCreate={createProject}
        onCreateExample={createExampleProjectFromManagement}
        onOpen={openProject}
        onArchive={archiveProject}
      />
    );
  }
  return (
    <div className="app-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">{t('workspace')}</p>
          <h1>{project.title || 'Untitled SRS project'}</h1>
        </div>
        <div className="top-actions">
          <button className="secondary" onClick={() => setIsProjectOpen(false)}>
            {t('backToProjects')}
          </button>
          <label className="language-control">
            {t('language')}
            <select
              value={language}
              onChange={(event) => setLanguage(event.target.value as Language)}
              aria-label={t('language')}
            >
              <option value="en">{t('english')}</option>
              <option value="pt-BR">{t('portuguese')}</option>
            </select>
          </label>
          <button
            className="secondary"
            onClick={() =>
              download(
                serializeMarkdown(project),
                'srs-specification.md',
                'text/markdown',
              )
            }
          >
            {t('exportMarkdown')}
          </button>
          <button onClick={saveRevision}>{t('saveRevision')}</button>
        </div>
      </header>
      <div className="layout">
        <aside className="sidebar" aria-label={t('document')}>
          <p className="sidebar-title">{t('document')}</p>
          {(
            [
              'overview',
              'requirements',
              'traceability',
              'reviews',
              'revisions',
              'help',
            ] as const
          ).map((item) => (
            <button
              key={item}
              className={view === item ? 'nav-item active' : 'nav-item'}
              onClick={() => setView(item)}
            >
              {t(item)}
              {item === 'requirements' && (
                <span>{project.requirements.length}</span>
              )}
              {item === 'traceability' && <span>{findings.length}</span>}
              {item === 'reviews' && (
                <span>{project.reviewDecisions.length}</span>
              )}
            </button>
          ))}
          <div className="sidebar-footer">
            <strong>
              {findings.length
                ? `${findings.length} ${t('findings')}`
                : t('noFindings')}
            </strong>
            <small>{message}</small>
          </div>
        </aside>
        <main className="content">
          {view === 'overview' && (
            <Overview
              project={project}
              updateProject={updateProject}
              addNeed={addNeed}
            />
          )}
          {view === 'requirements' && (
            <Requirements
              project={project}
              selected={selected}
              copy={t as RequirementCopy}
              onSelect={setSelectedId}
              onCloseEditor={() => setSelectedId(undefined)}
              onAdd={addRequirement}
              onUpdate={updateRequirement}
            />
          )}
          {view === 'traceability' && (
            <Traceability
              project={project}
              findings={findings}
              updateProject={updateProject}
              addVerificationRecord={addVerificationRecord}
              addWaiver={addWaiver}
            />
          )}
          {view === 'reviews' && (
            <Reviews
              project={project}
              updateProject={updateProject}
              addReviewDecision={addReviewDecision}
            />
          )}
          {view === 'revisions' && (
            <Revisions project={project} download={download} />
          )}
          {view === 'help' && <Help />}
        </main>
      </div>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LanguageProvider>
      <App />
    </LanguageProvider>
  </StrictMode>,
);
