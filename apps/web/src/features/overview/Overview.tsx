import type { Project, Section, StakeholderNeed } from '@srs/domain';
import { useState, type ReactNode } from 'react';
import {
  Archive,
  ArchiveRestore,
  ChevronRight,
  Plus,
  Trash2,
} from 'lucide-react';
import { useTranslation } from '../../shared/i18n';
import { ActionButton, FieldLabel, PageHeader } from '../../shared/ui';

type OverviewProps = {
  readonly project: Project;
  readonly updateProject: (changes: Partial<Project>) => void;
  readonly addNeed: () => string;
};

export function Overview({ project, updateProject, addNeed }: OverviewProps) {
  const { t } = useTranslation();
  const [selectedNeedId, setSelectedNeedId] = useState<string>();
  const [selectedSectionId, setSelectedSectionId] = useState<string>();
  const selectedNeed = project.needs.find(({ id }) => id === selectedNeedId);
  const selectedSection = project.sections.find(
    ({ id }) => id === selectedSectionId,
  );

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
        <div className="field-list">
          <FieldLabel
            label={t('stakeholders')}
            help={t('helpStakeholders')}
            closeLabel={t('closeHelp')}
          />
          <div className="stakeholder-list">
            {project.stakeholders.map((stakeholder, index) => (
              <div className="stakeholder-row" key={`${index}-${stakeholder}`}>
                <input
                  aria-label={`${t('stakeholder')} ${index + 1}`}
                  value={stakeholder}
                  placeholder={t('stakeholderPlaceholder')}
                  onChange={(event) => {
                    const stakeholders = [...project.stakeholders];
                    stakeholders[index] = event.target.value;
                    updateProject({ stakeholders });
                  }}
                />
                <button
                  className="small-button danger secondary"
                  type="button"
                  aria-label={`${t('removeStakeholder')} ${index + 1}`}
                  onClick={() =>
                    updateProject({
                      stakeholders: project.stakeholders.filter(
                        (_, itemIndex) => itemIndex !== index,
                      ),
                    })
                  }
                >
                  <Trash2 size={15} aria-hidden="true" />
                  {t('removeStakeholder')}
                </button>
              </div>
            ))}
          </div>
          <ActionButton
            variant="secondary"
            className="small-button stakeholder-add"
            onClick={() =>
              updateProject({ stakeholders: [...project.stakeholders, ''] })
            }
          >
            <Plus size={15} aria-hidden="true" />
            {t('addStakeholder')}
          </ActionButton>
        </div>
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
              updateProject({ glossary: lines(event.target.value) })
            }
            placeholder={t('onePerLine')}
          />
        </label>
      </section>
      <section className="panel">
        {selectedNeed ? (
          <NeedEditor
            need={selectedNeed}
            onBack={() => setSelectedNeedId(undefined)}
            onDelete={() => {
              updateProject({
                needs: project.needs.filter(
                  (item) => item.id !== selectedNeed.id,
                ),
                requirements: project.requirements.map((item) => ({
                  ...item,
                  needIds: item.needIds.filter((id) => id !== selectedNeed.id),
                })),
              });
              setSelectedNeedId(undefined);
            }}
            onUpdate={(changes) =>
              updateProject({
                needs: project.needs.map((item) =>
                  item.id === selectedNeed.id ? { ...item, ...changes } : item,
                ),
              })
            }
          />
        ) : (
          <EntryRegister
            eyebrow={t('traceabilityInputs')}
            title={t('stakeholderNeeds')}
            help={t('needHelp')}
            addLabel={t('addNeed')}
            onAdd={() => setSelectedNeedId(addNeed())}
            empty={t('needHelp')}
            entries={project.needs.map((need) => ({
              id: need.id,
              summary: need.statement || t('noValue'),
            }))}
            onSelect={setSelectedNeedId}
          />
        )}
      </section>
      <section className="panel">
        {selectedSection ? (
          <SectionEditor
            section={selectedSection}
            onBack={() => setSelectedSectionId(undefined)}
            onDelete={() => {
              updateProject({
                sections: project.sections.filter(
                  (item) => item.id !== selectedSection.id,
                ),
              });
              setSelectedSectionId(undefined);
            }}
            onUpdate={(changes) =>
              updateProject({
                sections: project.sections.map((item) =>
                  item.id === selectedSection.id
                    ? { ...item, ...changes }
                    : item,
                ),
              })
            }
          />
        ) : (
          <EntryRegister
            eyebrow={t('documentProfile')}
            title={t('orderedSections')}
            help={t('sectionPurpose')}
            addLabel={t('addSection')}
            onAdd={() => {
              const id = `section-${project.sections.length + 1}`;
              updateProject({
                sections: [
                  ...project.sections,
                  {
                    id,
                    title: t('newSection'),
                    description: '',
                    order: project.sections.length + 1,
                  },
                ],
              });
              setSelectedSectionId(id);
            }}
            empty={t('noValue')}
            entries={[...project.sections]
              .sort((a, b) => a.order - b.order)
              .map((section) => ({
                id: section.id,
                summary: section.title || t('noValue'),
              }))}
            onSelect={setSelectedSectionId}
          />
        )}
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
          {project.archived ? (
            <ArchiveRestore size={16} aria-hidden="true" />
          ) : (
            <Archive size={16} aria-hidden="true" />
          )}
          {project.archived ? t('restoreProject') : t('archiveProject')}
        </ActionButton>
      </section>
    </>
  );
}

function lines(value: string): string[] {
  return value
    .split('\n')
    .map((item) => item.trim())
    .filter(Boolean);
}

function EntryRegister({
  eyebrow,
  title,
  help,
  addLabel,
  onAdd,
  empty,
  entries,
  onSelect,
}: {
  readonly eyebrow: string;
  readonly title: string;
  readonly help: string;
  readonly addLabel: string;
  readonly onAdd: () => void;
  readonly empty: string;
  readonly entries: readonly { id: string; summary: string }[];
  readonly onSelect: (id: string) => void;
}) {
  return (
    <>
      <div className="section-heading">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h3>{title}</h3>
        </div>
        <ActionButton variant="secondary" onClick={onAdd}>
          <Plus size={16} aria-hidden="true" />
          {addLabel}
        </ActionButton>
      </div>
      <p className="muted">{help}</p>
      {entries.length === 0 ? (
        <p className="muted">{empty}</p>
      ) : (
        <div className="entry-register">
          {entries.map((entry) => (
            <button
              className="entry-register-row"
              type="button"
              key={entry.id}
              onClick={() => onSelect(entry.id)}
            >
              <strong>{entry.id}</strong>
              <span>{entry.summary}</span>
              <ChevronRight size={18} strokeWidth={1.8} aria-hidden="true" />
            </button>
          ))}
        </div>
      )}
    </>
  );
}

function NeedEditor({
  need,
  onBack,
  onDelete,
  onUpdate,
}: {
  readonly need: StakeholderNeed;
  readonly onBack: () => void;
  readonly onDelete: () => void;
  readonly onUpdate: (changes: Partial<StakeholderNeed>) => void;
}) {
  const { t } = useTranslation();
  return (
    <EntryEditor
      title={`${t('stakeholderNeeds')} · ${need.id}`}
      onBack={onBack}
      onDelete={onDelete}
    >
      <label>
        <FieldLabel
          label={t('needStatementField')}
          help={t('helpNeedStatement')}
          closeLabel={t('closeHelp')}
        />
        <input
          value={need.statement}
          onChange={(event) => onUpdate({ statement: event.target.value })}
        />
      </label>
      <label>
        <FieldLabel
          label={t('needSourceField')}
          help={t('helpNeedSource')}
          closeLabel={t('closeHelp')}
        />
        <input
          value={need.source}
          placeholder={t('source')}
          onChange={(event) => onUpdate({ source: event.target.value })}
        />
      </label>
    </EntryEditor>
  );
}

function SectionEditor({
  section,
  onBack,
  onDelete,
  onUpdate,
}: {
  readonly section: Section;
  readonly onBack: () => void;
  readonly onDelete: () => void;
  readonly onUpdate: (changes: Partial<Section>) => void;
}) {
  const { t } = useTranslation();
  return (
    <EntryEditor
      title={`${t('orderedSections')} · ${section.order}`}
      onBack={onBack}
      onDelete={onDelete}
    >
      <label>
        <FieldLabel
          label={t('sectionTitleField')}
          help={t('helpSectionTitle')}
          closeLabel={t('closeHelp')}
        />
        <input
          value={section.title}
          onChange={(event) => onUpdate({ title: event.target.value })}
        />
      </label>
      <label>
        <FieldLabel
          label={t('sectionDescriptionField')}
          help={t('helpSectionDescription')}
          closeLabel={t('closeHelp')}
        />
        <textarea
          rows={5}
          value={section.description}
          placeholder={t('sectionPurpose')}
          onChange={(event) => onUpdate({ description: event.target.value })}
        />
      </label>
    </EntryEditor>
  );
}

function EntryEditor({
  title,
  onBack,
  onDelete,
  children,
}: {
  readonly title: string;
  readonly onBack: () => void;
  readonly onDelete: () => void;
  readonly children: ReactNode;
}) {
  const { t } = useTranslation();
  return (
    <div className="entry-editor">
      <div className="section-heading">
        <div>
          <p className="eyebrow">{title}</p>
          <h3>{t('editEntry')}</h3>
        </div>
        <div className="editor-actions">
          <ActionButton
            variant="danger"
            onClick={() => {
              if (window.confirm(t('confirmDeleteEntry'))) onDelete();
            }}
          >
            <Trash2 size={16} aria-hidden="true" />
            {t('deleteEntry')}
          </ActionButton>
          <ActionButton variant="secondary" onClick={onBack}>
            {t('backToList')}
          </ActionButton>
        </div>
      </div>
      <div className="form-grid entry-editor-form">{children}</div>
    </div>
  );
}
