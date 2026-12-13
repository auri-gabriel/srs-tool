import { ProjectManagementScreen } from '../features/projects/ProjectManagementScreen';
import {
  ArrowLeft,
  CircleHelp,
  GitBranch,
  History,
  LayoutDashboard,
  ListChecks,
  MessageSquareCheck,
} from 'lucide-react';
import { ExportReviewDialog } from '../features/exports/ExportReviewDialog';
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
import { ActionButton, FieldHelpButton } from '../shared/ui';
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
    isExportReviewOpen,
    message,
    managementCopy,
    setProjectLanguage,
    selected,
    selectedField,
    setIsProjectOpen,
    setSelectedId,
    selectRequirement,
    openRequirementField,
    setSelectedField,
    updateProject,
    updateRequirement,
    deleteRequirement,
    createProject,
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
    openProject,
    exportProject,
    importProjectFile,
  } = controller;

  const navigationIcons = {
    overview: LayoutDashboard,
    requirements: ListChecks,
    traceability: GitBranch,
    reviews: MessageSquareCheck,
    revisions: History,
    help: CircleHelp,
  } as const;

  if (!isProjectOpen) {
    return (
      <ProjectManagementScreen
        projects={projects}
        copy={managementCopy}
        language={language}
        onLanguageChange={setLanguage}
        onCreate={createProject}
        onOpen={openProject}
        onArchive={archiveProject}
        onDelete={deleteProject}
        onExport={exportProject}
        onImport={importProjectFile}
        message={message}
      />
    );
  }
  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-brand">
          <ActionButton
            variant="secondary"
            className="workspace-back"
            onClick={() => setIsProjectOpen(false)}
            aria-label={t('backToProjects')}
          >
            <span className="back-icon" aria-hidden="true">
              <ArrowLeft size={18} strokeWidth={1.8} />
            </span>
            <span>{t('projects')}</span>
          </ActionButton>
          <span className="topbar-divider" aria-hidden="true" />
          <span className="tool-mark" aria-hidden="true">
            SRS
          </span>
          <div className="workspace-identity">
            <p className="eyebrow">{t('workspace')}</p>
            <h1>{project.title || t('untitledProject')}</h1>
          </div>
        </div>
        <div className="topbar-actions">
          <div className="form-control-with-help topbar-language-control">
            <label className="language-control">
              {t('language')}
              <select
                value={language}
                onChange={(event) =>
                  setProjectLanguage(event.target.value as Language)
                }
                aria-label={t('language')}
              >
                <option value="en">{t('english')}</option>
                <option value="pt-BR">{t('portuguese')}</option>
              </select>
            </label>
            <FieldHelpButton
              label={t('language')}
              help={t('helpLanguage')}
              closeLabel={t('closeHelp')}
            />
          </div>
        </div>
      </header>
      {isExportReviewOpen && (
        <ExportReviewDialog
          findings={findings}
          copy={t}
          onCancel={cancelMarkdownExport}
          onConfirm={confirmMarkdownExport}
        />
      )}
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
              <span className="nav-item-label">
                {(() => {
                  const Icon = navigationIcons[item];
                  return (
                    <Icon size={16} strokeWidth={1.8} aria-hidden="true" />
                  );
                })()}
                {t(item)}
              </span>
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
              focusField={selectedField}
              copy={t as RequirementCopy}
              onSelect={selectRequirement}
              onCloseEditor={() => {
                setSelectedId(undefined);
                setSelectedField(undefined);
              }}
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
              onOpenRequirement={openRequirementField}
            />
          )}
          {view === 'reviews' && (
            <Reviews
              project={project}
              updateProject={updateProject}
              addReviewDecision={addReviewDecision}
              addWaiver={addWaiver}
            />
          )}
          {view === 'revisions' && (
            <Revisions
              project={project}
              download={download}
              onExport={requestMarkdownExport}
              onSaveRevision={saveRevision}
            />
          )}
          {view === 'help' && <Help />}
        </main>
      </div>
    </div>
  );
}
