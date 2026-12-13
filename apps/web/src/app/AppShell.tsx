import { serializeMarkdown } from '@srs/domain';
import { ProjectManagementScreen } from '../features/projects/ProjectManagementScreen';
import {
  Requirements,
  type RequirementCopy,
} from '../features/requirements/Requirements';
import { Help } from '../features/help/Help';
import { Overview } from '../features/overview/Overview';
import { Revisions } from '../features/revisions/Revisions';
import { Reviews } from '../features/reviews/Reviews';
import { Traceability } from '../features/traceability/Traceability';
import { type Language } from '../shared/i18n';
import { type AppController } from './appController';

export function AppShell({ controller }: { controller: AppController }) {
  const {
    isProjectOpen,
    projects,
    project,
    language,
    setLanguage,
    t,
    view,
    setView,
    findings,
    message,
    managementCopy,
    selected,
    setIsProjectOpen,
    setSelectedId,
    updateProject,
    updateRequirement,
    deleteRequirement,
    createProject,
    createExampleProject,
    addRequirement,
    addNeed,
    addVerificationRecord,
    addReviewDecision,
    addWaiver,
    download,
    saveRevision,
    archiveProject,
    openProject,
  } = controller;

  if (!isProjectOpen) {
    return (
      <ProjectManagementScreen
        projects={projects}
        copy={managementCopy}
        language={language}
        onLanguageChange={setLanguage}
        onCreate={createProject}
        onCreateExample={createExampleProject}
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
              onDelete={deleteRequirement}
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
