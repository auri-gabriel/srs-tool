import type { Project } from '@srs/domain';
import { useTranslation } from '../../shared/i18n';
import {
  ActionButton,
  FieldHelpButton,
  FieldLabel,
  PageHeader,
} from '../../shared/ui';

export function Overview({
  project,
  updateProject,
  addNeed,
}: {
  project: Project;
  updateProject: (changes: Partial<Project>) => void;
  addNeed: () => void;
}) {
  const { t } = useTranslation();
  return (
    <>
      <PageHeader
        eyebrow={t('projectContext')}
        title={t('projectFrame')}
        actions={<span className="status-pill">{t('localDraft')}</span>}
      />
      <section className="panel form-grid">
        <label>
          <FieldLabel
            label={t('projectTitle')}
            help={t('helpProjectTitle')}
            closeLabel={t('closeHelp')}
          />
          <input
            value={project.title}
            onChange={(event) => updateProject({ title: event.target.value })}
          />
        </label>
        <label>
          <FieldLabel
            label={t('scope')}
            help={t('helpScope')}
            closeLabel={t('closeHelp')}
          />
          <textarea
            rows={4}
            value={project.scope}
            onChange={(event) => updateProject({ scope: event.target.value })}
            placeholder={t('scopePlaceholder')}
          />
        </label>
        <label>
          <FieldLabel
            label={t('stakeholders')}
            help={t('helpStakeholders')}
            closeLabel={t('closeHelp')}
          />
          <textarea
            rows={4}
            value={project.stakeholders.join('\n')}
            onChange={(event) =>
              updateProject({
                stakeholders: event.target.value
                  .split('\n')
                  .map((item) => item.trim())
                  .filter(Boolean),
              })
            }
            placeholder={t('onePerLine')}
          />
        </label>
        <label>
          <FieldLabel
            label={t('glossary')}
            help={t('helpGlossary')}
            closeLabel={t('closeHelp')}
          />
          <textarea
            rows={4}
            value={project.glossary.join('\n')}
            onChange={(event) =>
              updateProject({
                glossary: event.target.value
                  .split('\n')
                  .map((item) => item.trim())
                  .filter(Boolean),
              })
            }
            placeholder={t('onePerLine')}
          />
        </label>
      </section>
      <section className="panel">
        <div className="section-heading">
          <div>
            <p className="eyebrow">{t('traceabilityInputs')}</p>
            <h3>{t('stakeholderNeeds')}</h3>
          </div>
          <ActionButton variant="secondary" onClick={addNeed}>
            {t('addNeed')}
          </ActionButton>
        </div>
        {project.needs.length === 0 ? (
          <p className="muted">{t('needHelp')}</p>
        ) : (
          project.needs.map((need, index) => (
            <div className="inline-row" key={need.id}>
              <strong>{need.id}</strong>
              <div className="form-control-with-help">
                <input
                  aria-label={`${t('needStatementField')} ${index + 1}`}
                  value={need.statement}
                  onChange={(event) =>
                    updateProject({
                      needs: project.needs.map((item) =>
                        item.id === need.id
                          ? { ...item, statement: event.target.value }
                          : item,
                      ),
                    })
                  }
                />
                <FieldHelpButton
                  label={t('needStatementField')}
                  help={t('helpNeedStatement')}
                  closeLabel={t('closeHelp')}
                />
              </div>
              <div className="form-control-with-help">
                <input
                  aria-label={`${t('needSourceField')} ${index + 1}`}
                  value={need.source}
                  placeholder={t('source')}
                  onChange={(event) =>
                    updateProject({
                      needs: project.needs.map((item) =>
                        item.id === need.id
                          ? { ...item, source: event.target.value }
                          : item,
                      ),
                    })
                  }
                />
                <FieldHelpButton
                  label={t('needSourceField')}
                  help={t('helpNeedSource')}
                  closeLabel={t('closeHelp')}
                />
              </div>
            </div>
          ))
        )}
      </section>
      <section className="panel">
        <div className="section-heading">
          <div>
            <p className="eyebrow">{t('documentProfile')}</p>
            <h3>{t('orderedSections')}</h3>
          </div>
        </div>
        <div className="section-list">
          {[...project.sections]
            .sort((a, b) => a.order - b.order)
            .map((section, index) => (
              <div className="section-editor" key={section.id}>
                <strong>{index + 1}</strong>
                <div className="form-control-with-help">
                  <input
                    aria-label={`${t('sectionTitleField')} ${index + 1}`}
                    value={section.title}
                    onChange={(event) =>
                      updateProject({
                        sections: project.sections.map((item) =>
                          item.id === section.id
                            ? { ...item, title: event.target.value }
                            : item,
                        ),
                      })
                    }
                  />
                  <FieldHelpButton
                    label={t('sectionTitleField')}
                    help={t('helpSectionTitle')}
                    closeLabel={t('closeHelp')}
                  />
                </div>
                <div className="form-control-with-help">
                  <textarea
                    aria-label={`${t('sectionDescriptionField')} ${index + 1}`}
                    rows={2}
                    value={section.description}
                    placeholder={t('sectionPurpose')}
                    onChange={(event) =>
                      updateProject({
                        sections: project.sections.map((item) =>
                          item.id === section.id
                            ? { ...item, description: event.target.value }
                            : item,
                        ),
                      })
                    }
                  />
                  <FieldHelpButton
                    label={t('sectionDescriptionField')}
                    help={t('helpSectionDescription')}
                    closeLabel={t('closeHelp')}
                  />
                </div>
              </div>
            ))}
        </div>
        <ActionButton
          variant="secondary"
          onClick={() =>
            updateProject({
              sections: [
                ...project.sections,
                {
                  id: `section-${project.sections.length + 1}`,
                  title: t('newSection'),
                  description: '',
                  order: project.sections.length + 1,
                },
              ],
            })
          }
        >
          {t('addSection')}
        </ActionButton>
      </section>
      <section className="panel archive-panel">
        <div>
          <p className="eyebrow">{t('projectLifecycle')}</p>
          <h3>
            {project.archived ? t('archivedProject') : t('activeProject')}
          </h3>
          <p className="muted">{t('archivedHelp')}</p>
        </div>
        <ActionButton
          variant="secondary"
          onClick={() => updateProject({ archived: !project.archived })}
        >
          {project.archived ? t('restoreProject') : t('archiveProject')}
        </ActionButton>
      </section>
    </>
  );
}
