import type { Project } from '@srs/domain';
import { useState } from 'react';
import {
  Archive,
  ArchiveRestore,
  Download,
  FolderOpen,
  Plus,
  Trash2,
  Upload,
} from 'lucide-react';
import type { Language } from '../../shared/i18n';
import { ActionButton, FieldHelpButton } from '../../shared/ui';

export type ProjectTemplate = 'blank' | 'example';

export type ProjectManagementCopy = {
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly newProject: string;
  readonly newProjectHelp: string;
  readonly projectTemplate: string;
  readonly blankTemplate: string;
  readonly exampleTemplate: string;
  readonly projectName: string;
  readonly projectLanguage: string;
  readonly create: string;
  readonly cancel: string;
  readonly activeProjects: string;
  readonly archivedProjects: string;
  readonly openProject: string;
  readonly restoreProject: string;
  readonly archiveProject: string;
  readonly exportProject: string;
  readonly deleteProject: string;
  readonly confirmDeleteProject: string;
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
  readonly projectLanguageEnglish: string;
  readonly projectLanguagePortuguese: string;
  readonly helpLanguage: string;
  readonly closeHelp: string;
};

type ProjectManagementScreenProps = {
  readonly projects: readonly Project[];
  readonly copy: ProjectManagementCopy;
  readonly onCreate: (
    template: ProjectTemplate,
    language: Language,
    title: string,
  ) => void;
  readonly onOpen: (project: Project) => void;
  readonly onArchive: (project: Project) => void;
  readonly onDelete: (project: Project) => void;
  readonly onExport: (project: Project) => void;
  readonly onImport: (file: File) => void;
  readonly message: string;
  readonly language: Language;
  readonly onLanguageChange: (language: Language) => void;
};

export function ProjectManagementScreen({
  projects,
  copy,
  onCreate,
  onOpen,
  onArchive,
  onDelete,
  onExport,
  onImport,
  message,
  language,
  onLanguageChange,
}: ProjectManagementScreenProps) {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [template, setTemplate] = useState<ProjectTemplate>('blank');
  const [projectLanguage, setProjectLanguage] = useState<Language>(language);
  const [title, setTitle] = useState('');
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
      <p className="management-project-language">
        {copy.projectLanguage}:{' '}
        {project.language === 'pt-BR'
          ? copy.projectLanguagePortuguese
          : copy.projectLanguageEnglish}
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
          <FolderOpen size={16} aria-hidden="true" />
          {copy.openProject}
        </ActionButton>
        <ActionButton variant="secondary" onClick={() => onArchive(project)}>
          {project.archived ? (
            <ArchiveRestore size={16} aria-hidden="true" />
          ) : (
            <Archive size={16} aria-hidden="true" />
          )}
          {project.archived ? copy.restoreProject : copy.archiveProject}
        </ActionButton>
        <ActionButton variant="secondary" onClick={() => onExport(project)}>
          <Download size={16} aria-hidden="true" />
          {copy.exportProject}
        </ActionButton>
        <ActionButton
          variant="danger"
          onClick={() => {
            if (window.confirm(copy.confirmDeleteProject)) onDelete(project);
          }}
        >
          <Trash2 size={16} aria-hidden="true" />
          {copy.deleteProject}
        </ActionButton>
      </div>
    </article>
  );

  const importControl = (
    <label className="file-button secondary">
      <Upload size={16} aria-hidden="true" />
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
            <ActionButton onClick={() => setIsCreateOpen(true)}>
              <Plus size={16} aria-hidden="true" />
              {copy.newProject}
            </ActionButton>
            {importControl}
          </div>
        </section>
        {isCreateOpen && (
          <section className="panel project-create-form">
            <div className="section-heading">
              <div>
                <p className="eyebrow">{copy.newProject}</p>
                <h2>{copy.newProject}</h2>
                <p className="muted">{copy.newProjectHelp}</p>
              </div>
            </div>
            <div className="form-grid">
              <label>
                {copy.projectName}
                <input
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  placeholder={copy.untitledProject}
                />
              </label>
              <label>
                {copy.projectTemplate}
                <select
                  value={template}
                  onChange={(event) =>
                    setTemplate(event.target.value as ProjectTemplate)
                  }
                >
                  <option value="blank">{copy.blankTemplate}</option>
                  <option value="example">{copy.exampleTemplate}</option>
                </select>
              </label>
              <label>
                {copy.projectLanguage}
                <select
                  value={projectLanguage}
                  onChange={(event) =>
                    setProjectLanguage(event.target.value as Language)
                  }
                >
                  <option value="en">{copy.projectLanguageEnglish}</option>
                  <option value="pt-BR">
                    {copy.projectLanguagePortuguese}
                  </option>
                </select>
              </label>
            </div>
            <div className="management-project-actions">
              <ActionButton
                onClick={() => {
                  onCreate(template, projectLanguage, title);
                  setIsCreateOpen(false);
                }}
              >
                <Plus size={16} aria-hidden="true" />
                {copy.create}
              </ActionButton>
              <ActionButton
                variant="secondary"
                onClick={() => setIsCreateOpen(false)}
              >
                {copy.cancel}
              </ActionButton>
            </div>
          </section>
        )}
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
