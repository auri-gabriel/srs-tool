import type { Project } from '@srs/domain';
import { ActionButton } from '../../shared/ui';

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
    <article className="project-card" key={project.id}>
      <div className="project-card-heading">
        <div>
          <p className="eyebrow">
            {project.archived ? copy.archived : copy.active}
          </p>
          <h3>{project.title || copy.untitledProject}</h3>
        </div>
        <span className="project-card-id">{project.id}</span>
      </div>
      <p>{project.scope || copy.noValue}</p>
      <div className="project-card-meta">
        <span>
          {project.requirements.length} {copy.requirements}
        </span>
        <span>
          {project.revisions.length} {copy.revisions}
        </span>
      </div>
      <div className="project-card-actions">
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
  return (
    <main className="management-shell">
      <header className="management-header">
        <label className="management-language language-control">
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
        <p className="eyebrow">{copy.eyebrow}</p>
        <h1>{copy.title}</h1>
        <p>{copy.description}</p>
        <div className="management-actions">
          <ActionButton onClick={onCreate}>{copy.newProject}</ActionButton>
          <ActionButton variant="secondary" onClick={onCreateExample}>
            {copy.exampleProject}
          </ActionButton>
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
        </div>
        <p className="file-help">{copy.projectFileHelp}</p>
        <p className="file-status" role="status">
          {message}
        </p>
      </header>
      <section className="project-list-section">
        <div className="section-heading">
          <h2>{copy.activeProjects}</h2>
          <span>{activeProjects.length}</span>
        </div>
        {activeProjects.length ? (
          <div className="project-grid">
            {activeProjects.map(renderProject)}
          </div>
        ) : (
          <p className="empty-management-state">{copy.noProjects}</p>
        )}
      </section>
      {archivedProjects.length > 0 && (
        <section className="project-list-section archived-projects">
          <div className="section-heading">
            <h2>{copy.archivedProjects}</h2>
            <span>{archivedProjects.length}</span>
          </div>
          <div className="project-grid">
            {archivedProjects.map(renderProject)}
          </div>
        </section>
      )}
    </main>
  );
}
