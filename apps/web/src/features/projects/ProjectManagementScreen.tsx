import type { Project } from '@srs/domain';
import { ActionButton, FieldHelpButton } from '../../shared/ui';

export type ProjectManagementCopy = {
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly newProject: string;
  readonly exampleProject: string;
  readonly activeProjects: string;
  readonly archivedProjects: string;
  readonly openProject: string;
  readonly restoreProject: string;
  readonly archiveProject: string;
  readonly exportProject: string;
  readonly importProject: string;
  readonly projectFileHelp: string;
  readonly message: string;
  readonly untitledProject: string;
  readonly noValue: string;
  readonly noProjects: string;
  readonly requirements: string;
  readonly revisions: string;
  readonly archived: string;
  readonly active: string;
  readonly language: string;
  readonly english: string;
  readonly portuguese: string;
  readonly helpLanguage: string;
  readonly closeHelp: string;
};

type ProjectManagementScreenProps = {
  readonly projects: readonly Project[];
  readonly copy: ProjectManagementCopy;
  readonly onCreate: () => void;
  readonly onCreateExample: () => void;
  readonly onOpen: (project: Project) => void;
  readonly onArchive: (project: Project) => void;
  readonly onExport: (project: Project) => void;
  readonly onImport: (file: File) => void;
  readonly message: string;
  readonly language: 'en' | 'pt-BR';
  readonly onLanguageChange: (language: 'en' | 'pt-BR') => void;
};

export function ProjectManagementScreen({
  projects,
  copy,
  onCreate,
  onCreateExample,
  onOpen,
  onArchive,
  onExport,
  onImport,
  message,
  language,
  onLanguageChange,
}: ProjectManagementScreenProps) {
  const activeProjects = projects.filter((project) => !project.archived);
  const archivedProjects = projects.filter((project) => project.archived);
  const renderProject = (project: Project) => (
    <article className="management-project-card" key={project.id}>
      <div className="management-project-heading">
        <div>
          <span className="project-state">
            {project.archived ? copy.archived : copy.active}
          </span>
          <h3>{project.title || copy.untitledProject}</h3>
        </div>
        <code>{project.id}</code>
      </div>
      <p className="management-project-scope">
        {project.scope || copy.noValue}
      </p>
      <dl className="management-project-meta">
        <div>
          <dt>{copy.requirements}</dt>
          <dd>{project.requirements.length}</dd>
        </div>
        <div>
          <dt>{copy.revisions}</dt>
          <dd>{project.revisions.length}</dd>
        </div>
      </dl>
      <div className="management-project-actions">
        <ActionButton onClick={() => onOpen(project)}>
          {copy.openProject}
        </ActionButton>
        <ActionButton variant="secondary" onClick={() => onArchive(project)}>
          {project.archived ? copy.restoreProject : copy.archiveProject}
        </ActionButton>
        <ActionButton variant="secondary" onClick={() => onExport(project)}>
          {copy.exportProject}
        </ActionButton>
      </div>
    </article>
  );

  const importControl = (
    <label className="file-button secondary">
      {copy.importProject}
      <input
        type="file"
        accept="application/json,.json"
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) onImport(file);
          event.currentTarget.value = '';
        }}
      />
    </label>
  );

  return (
    <main className="project-management-shell">
      <header className="project-management-header">
        <div>
          <p className="eyebrow">{copy.eyebrow}</p>
          <h1>{copy.title}</h1>
          <p>{copy.description}</p>
        </div>
        <div className="form-control-with-help management-language-control">
          <label className="language-control">
            {copy.language}
            <select
              value={language}
              onChange={(event) =>
                onLanguageChange(event.target.value as 'en' | 'pt-BR')
              }
              aria-label={copy.language}
            >
              <option value="en">{copy.english}</option>
              <option value="pt-BR">{copy.portuguese}</option>
            </select>
          </label>
          <FieldHelpButton
            label={copy.language}
            help={copy.helpLanguage}
            closeLabel={copy.closeHelp}
          />
        </div>
      </header>
      <div className="project-management-content">
        <section className="project-management-toolbar">
          <div>
            <h2>{copy.activeProjects}</h2>
            <p>{copy.projectFileHelp}</p>
          </div>
          <div className="management-actions">
            <ActionButton onClick={onCreate}>{copy.newProject}</ActionButton>
            <ActionButton variant="secondary" onClick={onCreateExample}>
              {copy.exampleProject}
            </ActionButton>
            {importControl}
          </div>
        </section>
        <p className="file-status" role="status">
          {message}
        </p>
        <section className="project-management-list">
          {activeProjects.length ? (
            <div className="management-project-grid">
              {activeProjects.map(renderProject)}
            </div>
          ) : (
            <p className="management-empty-state">{copy.noProjects}</p>
          )}
        </section>
        {archivedProjects.length > 0 && (
          <section className="project-management-list">
            <div className="management-section-heading">
              <h2>{copy.archivedProjects}</h2>
              <span>{archivedProjects.length}</span>
            </div>
            <div className="management-project-grid">
              {archivedProjects.map(renderProject)}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
