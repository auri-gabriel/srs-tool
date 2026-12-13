import type {
  Project,
  Requirement,
  RequirementStatus,
  VerificationMethod,
} from '@srs/domain';
import { useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeft, ChevronRight, Pencil, Plus, Trash2 } from 'lucide-react';
import type { RequirementField } from './requirementFields';
import { ActionButton, FieldLabel, PageHeader } from '../../shared/ui';
export type { RequirementField } from './requirementFields';

type RequirementTranslationKey =
  | 'requirementManagement'
  | 'verifiableRequirements'
  | 'addRequirement'
  | 'requirementManagementHelp'
  | 'searchRequirements'
  | 'searchPlaceholder'
  | 'filterStatus'
  | 'filterType'
  | 'allStatuses'
  | 'draft'
  | 'review'
  | 'approved'
  | 'rejected'
  | 'allTypes'
  | 'functional'
  | 'quality'
  | 'constraint'
  | 'verification'
  | 'allVerification'
  | 'missingVerificationFilter'
  | 'showingRequirements'
  | 'ofRequirements'
  | 'noMatchingRequirements'
  | 'noRequirements'
  | 'requirement'
  | 'title'
  | 'type'
  | 'priority'
  | 'status'
  | 'must'
  | 'should'
  | 'could'
  | 'editRequirement'
  | 'selectRequirement'
  | 'selectRequirementHelp'
  | 'firstRequirement'
  | 'backToRegister'
  | 'requirementEditor'
  | 'requirementEditorHelp'
  | 'doneEditing'
  | 'deleteRequirement'
  | 'confirmDeleteRequirement'
  | 'confirmDeleteRequirementHelp'
  | 'cancelDelete'
  | 'requirementDetails'
  | 'statement'
  | 'oneClearObligation'
  | 'selectMethod'
  | 'test'
  | 'inspection'
  | 'analysis'
  | 'demonstration'
  | 'source'
  | 'sourcePlaceholder'
  | 'acceptanceCriteria'
  | 'rationale'
  | 'stakeholderNeeds'
  | 'selectionHelp'
  | 'relatedRequirements'
  | 'verificationRecords'
  | 'addItem'
  | 'addSelected'
  | 'removeItem'
  | 'noAvailableItems'
  | 'cancel'
  | 'noValue'
  | 'untitledRequirement'
  | 'helpRequirementTitle'
  | 'helpStatement'
  | 'helpType'
  | 'helpPriority'
  | 'helpStatus'
  | 'helpVerification'
  | 'helpSource'
  | 'helpAcceptanceCriteria'
  | 'helpRationale'
  | 'helpStakeholderNeeds'
  | 'helpRelatedRequirements'
  | 'helpVerificationRecords'
  | 'closeHelp';

export type RequirementCopy = (key: RequirementTranslationKey) => string;

type RequirementsProps = {
  readonly project: Project;
  readonly selected?: Requirement;
  readonly focusField?: RequirementField;
  readonly copy: RequirementCopy;
  readonly onSelect: (id: string) => void;
  readonly onCloseEditor: () => void;
  readonly onAdd: () => void;
  readonly onUpdate: (changes: Partial<Requirement>) => void;
  readonly onDelete: () => void;
};

export function Requirements({
  project,
  selected,
  focusField,
  copy,
  onSelect,
  onCloseEditor,
  onAdd,
  onUpdate,
  onDelete,
}: RequirementsProps) {
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [verificationFilter, setVerificationFilter] = useState('');

  if (selected) {
    return (
      <RequirementEditor
        requirement={selected}
        project={project}
        copy={copy}
        onUpdate={onUpdate}
        onDelete={onDelete}
        focusField={focusField}
        onClose={onCloseEditor}
      />
    );
  }

  const filteredRequirements = project.requirements.filter((item) => {
    const searchText =
      `${item.id} ${item.title} ${item.statement}`.toLowerCase();
    const matchesQuery = searchText.includes(query.trim().toLowerCase());
    const matchesStatus = !statusFilter || item.status === statusFilter;
    const matchesType = !typeFilter || item.type === typeFilter;
    const matchesVerification =
      !verificationFilter ||
      (verificationFilter === 'missing'
        ? !item.verificationMethod
        : Boolean(item.verificationMethod));
    return matchesQuery && matchesStatus && matchesType && matchesVerification;
  });

  return (
    <>
      <PageHeader
        eyebrow={copy('requirementManagement')}
        title={copy('verifiableRequirements')}
        actions={
          <ActionButton onClick={onAdd}>
            <Plus size={16} aria-hidden="true" />
            {copy('addRequirement')}
          </ActionButton>
        }
      />
      <section className="panel requirement-management-panel">
        <p className="muted">{copy('requirementManagementHelp')}</p>
        <div className="requirement-filters">
          <label>
            {copy('searchRequirements')}
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={copy('searchPlaceholder')}
            />
          </label>
          <label>
            {copy('filterStatus')}
            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
            >
              <option value="">{copy('allStatuses')}</option>
              <option value="draft">{copy('draft')}</option>
              <option value="review">{copy('review')}</option>
              <option value="approved">{copy('approved')}</option>
              <option value="rejected">{copy('rejected')}</option>
            </select>
          </label>
          <label>
            {copy('filterType')}
            <select
              value={typeFilter}
              onChange={(event) => setTypeFilter(event.target.value)}
            >
              <option value="">{copy('allTypes')}</option>
              <option value="functional">{copy('functional')}</option>
              <option value="quality">{copy('quality')}</option>
              <option value="constraint">{copy('constraint')}</option>
            </select>
          </label>
          <label>
            {copy('verification')}
            <select
              value={verificationFilter}
              onChange={(event) => setVerificationFilter(event.target.value)}
            >
              <option value="">{copy('allVerification')}</option>
              <option value="missing">
                {copy('missingVerificationFilter')}
              </option>
              <option value="assigned">{copy('verification')}</option>
            </select>
          </label>
        </div>
        <p className="filter-summary">
          {copy('showingRequirements')} {filteredRequirements.length}{' '}
          {copy('ofRequirements')} {project.requirements.length}
        </p>
        {filteredRequirements.length === 0 ? (
          <p className="empty-management-state">
            {project.requirements.length
              ? copy('noMatchingRequirements')
              : copy('noRequirements')}
          </p>
        ) : (
          <div className="table-wrap">
            <table className="requirement-table">
              <thead>
                <tr>
                  <th>{copy('requirement')}</th>
                  <th>{copy('title')}</th>
                  <th>{copy('type')}</th>
                  <th>{copy('priority')}</th>
                  <th>{copy('status')}</th>
                  <th>{copy('verification')}</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {filteredRequirements.map((item) => (
                  <tr key={item.id}>
                    <th>{item.id}</th>
                    <td>{item.title || copy('untitledRequirement')}</td>
                    <td>{copy(item.type)}</td>
                    <td>{copy(item.priority)}</td>
                    <td>{copy(item.status)}</td>
                    <td>
                      {item.verificationMethod
                        ? copy(item.verificationMethod)
                        : copy('missingVerificationFilter')}
                    </td>
                    <td>
                      <button
                        className="small-button secondary"
                        onClick={() => onSelect(item.id)}
                      >
                        <Pencil size={14} aria-hidden="true" />
                        {copy('editRequirement')}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
      <section className="panel empty-state">
        <h3>{copy('selectRequirement')}</h3>
        <p>
          {project.requirements.length
            ? copy('selectRequirementHelp')
            : copy('firstRequirement')}
        </p>
      </section>
    </>
  );
}

function RequirementEditor({
  requirement,
  project,
  copy,
  onUpdate,
  onDelete,
  focusField,
  onClose,
}: {
  readonly requirement: Requirement;
  readonly project: Project;
  readonly copy: RequirementCopy;
  readonly onUpdate: (changes: Partial<Requirement>) => void;
  readonly onDelete: () => void;
  readonly focusField?: RequirementField;
  readonly onClose: () => void;
}) {
  const [isDeleteConfirmationVisible, setIsDeleteConfirmationVisible] =
    useState(false);
  return (
    <div className="requirement-editor-view">
      <div className="editor-view-heading">
        <div>
          <button className="back-button" onClick={onClose}>
            <ArrowLeft size={16} aria-hidden="true" /> {copy('backToRegister')}
          </button>
          <p className="eyebrow">{copy('requirementEditor')}</p>
          <h2>
            {requirement.id} · {requirement.title || copy('requirementDetails')}
          </h2>
          <p className="muted">{copy('requirementEditorHelp')}</p>
        </div>
        <div className="editor-actions">
          <button
            className="danger secondary"
            onClick={() => setIsDeleteConfirmationVisible(true)}
          >
            <Trash2 size={16} aria-hidden="true" />
            {copy('deleteRequirement')}
          </button>
          <button className="secondary" onClick={onClose}>
            {copy('doneEditing')}
          </button>
        </div>
      </div>
      {isDeleteConfirmationVisible && (
        <section
          className="delete-confirmation"
          role="alertdialog"
          aria-live="assertive"
        >
          <div>
            <strong>{copy('confirmDeleteRequirement')}</strong>
            <p>{copy('confirmDeleteRequirementHelp')}</p>
          </div>
          <div className="editor-actions">
            <button
              className="secondary"
              onClick={() => setIsDeleteConfirmationVisible(false)}
            >
              {copy('cancelDelete')}
            </button>
            <button className="danger" onClick={onDelete}>
              <Trash2 size={16} aria-hidden="true" />
              {copy('deleteRequirement')}
            </button>
          </div>
        </section>
      )}
      <RequirementForm
        requirement={requirement}
        project={project}
        copy={copy}
        onUpdate={onUpdate}
        focusField={focusField}
      />
    </div>
  );
}

function RequirementForm({
  requirement,
  project,
  copy,
  onUpdate,
  focusField,
}: {
  readonly requirement: Requirement;
  readonly project: Project;
  readonly copy: RequirementCopy;
  readonly onUpdate: (changes: Partial<Requirement>) => void;
  readonly focusField?: RequirementField;
}) {
  return (
    <section className="panel requirement-form">
      <div className="form-heading">
        <div>
          <p className="eyebrow">{requirement.id}</p>
          <h3>{copy('requirementDetails')}</h3>
        </div>
        <span className="status-pill">{requirement.status}</span>
      </div>
      <label>
        <FieldLabel
          label={copy('title')}
          help={copy('helpRequirementTitle')}
          closeLabel={copy('closeHelp')}
        />
        <input
          autoFocus={focusField === 'title'}
          value={requirement.title}
          onChange={(event) => onUpdate({ title: event.target.value })}
        />
      </label>
      <label>
        <FieldLabel
          label={copy('statement')}
          help={copy('helpStatement')}
          closeLabel={copy('closeHelp')}
        />
        <textarea
          autoFocus={focusField === 'statement'}
          rows={5}
          value={requirement.statement}
          onChange={(event) => onUpdate({ statement: event.target.value })}
          placeholder={copy('oneClearObligation')}
        />
      </label>
      <div className="two-col">
        <label>
          <FieldLabel
            label={copy('type')}
            help={copy('helpType')}
            closeLabel={copy('closeHelp')}
          />
          <select
            value={requirement.type}
            onChange={(event) =>
              onUpdate({ type: event.target.value as Requirement['type'] })
            }
          >
            <option value="functional">{copy('functional')}</option>
            <option value="quality">{copy('quality')}</option>
            <option value="constraint">{copy('constraint')}</option>
          </select>
        </label>
        <label>
          <FieldLabel
            label={copy('priority')}
            help={copy('helpPriority')}
            closeLabel={copy('closeHelp')}
          />
          <select
            value={requirement.priority}
            onChange={(event) =>
              onUpdate({
                priority: event.target.value as Requirement['priority'],
              })
            }
          >
            <option value="must">{copy('must')}</option>
            <option value="should">{copy('should')}</option>
            <option value="could">{copy('could')}</option>
          </select>
        </label>
        <label>
          <FieldLabel
            label={copy('status')}
            help={copy('helpStatus')}
            closeLabel={copy('closeHelp')}
          />
          <select
            value={requirement.status}
            onChange={(event) =>
              onUpdate({ status: event.target.value as RequirementStatus })
            }
          >
            <option value="draft">{copy('draft')}</option>
            <option value="review">{copy('review')}</option>
            <option value="approved">{copy('approved')}</option>
            <option value="rejected">{copy('rejected')}</option>
          </select>
        </label>
        <label>
          <FieldLabel
            label={copy('verification')}
            help={copy('helpVerification')}
            closeLabel={copy('closeHelp')}
          />
          <select
            autoFocus={focusField === 'verificationMethod'}
            value={requirement.verificationMethod ?? ''}
            onChange={(event) =>
              onUpdate({
                verificationMethod: (event.target.value || undefined) as
                  VerificationMethod | undefined,
              })
            }
          >
            <option value="">{copy('selectMethod')}</option>
            <option value="test">{copy('test')}</option>
            <option value="inspection">{copy('inspection')}</option>
            <option value="analysis">{copy('analysis')}</option>
            <option value="demonstration">{copy('demonstration')}</option>
          </select>
        </label>
      </div>
      <label>
        <FieldLabel
          label={copy('source')}
          help={copy('helpSource')}
          closeLabel={copy('closeHelp')}
        />
        <input
          autoFocus={focusField === 'source'}
          value={requirement.source}
          onChange={(event) => onUpdate({ source: event.target.value })}
          placeholder={copy('sourcePlaceholder')}
        />
      </label>
      <label>
        <FieldLabel
          label={copy('acceptanceCriteria')}
          help={copy('helpAcceptanceCriteria')}
          closeLabel={copy('closeHelp')}
        />
        <textarea
          autoFocus={focusField === 'acceptanceCriteria'}
          rows={3}
          value={requirement.acceptanceCriteria}
          onChange={(event) =>
            onUpdate({ acceptanceCriteria: event.target.value })
          }
        />
      </label>
      <label>
        <FieldLabel
          label={copy('rationale')}
          help={copy('helpRationale')}
          closeLabel={copy('closeHelp')}
        />
        <textarea
          rows={2}
          value={requirement.rationale}
          onChange={(event) => onUpdate({ rationale: event.target.value })}
        />
      </label>
      <RelationshipPicker
        label={copy('stakeholderNeeds')}
        help={copy('helpStakeholderNeeds')}
        selectedIds={requirement.needIds}
        items={project.needs.map((need) => ({
          id: need.id,
          label: need.statement || copy('noValue'),
        }))}
        copy={copy}
        onChange={(needIds) => onUpdate({ needIds })}
      />
      <RelationshipPicker
        label={copy('relatedRequirements')}
        help={copy('helpRelatedRequirements')}
        selectedIds={requirement.relatedRequirementIds}
        items={project.requirements
          .filter((item) => item.id !== requirement.id)
          .map((item) => ({
            id: item.id,
            label: item.title || copy('noValue'),
          }))}
        copy={copy}
        autoFocus={focusField === 'relatedRequirementIds'}
        onChange={(relatedRequirementIds) =>
          onUpdate({ relatedRequirementIds })
        }
      />
      <RelationshipPicker
        label={copy('verificationRecords')}
        help={copy('helpVerificationRecords')}
        selectedIds={requirement.verificationRecordIds}
        items={project.verificationRecords.map((record) => ({
          id: record.id,
          label: record.title || copy('noValue'),
        }))}
        copy={copy}
        onChange={(verificationRecordIds) =>
          onUpdate({ verificationRecordIds })
        }
      />
    </section>
  );
}

type RelationshipItem = { readonly id: string; readonly label: string };

function RelationshipPicker({
  label,
  help,
  selectedIds,
  items,
  copy,
  autoFocus,
  onChange,
}: {
  readonly label: string;
  readonly help: string;
  readonly selectedIds: readonly string[];
  readonly items: readonly RelationshipItem[];
  readonly copy: RequirementCopy;
  readonly autoFocus?: boolean;
  readonly onChange: (ids: string[]) => void;
}) {
  const [isAdding, setIsAdding] = useState(false);
  const [pendingIds, setPendingIds] = useState<string[]>([]);
  const selectedItems = selectedIds
    .map((id) => items.find((item) => item.id === id))
    .filter((item): item is RelationshipItem => item !== undefined);
  const availableItems = items.filter((item) => !selectedIds.includes(item.id));

  const openPicker = () => {
    setPendingIds([]);
    setIsAdding(true);
  };

  return (
    <div className="relationship-picker">
      <div className="relationship-picker-heading">
        <FieldLabel label={label} help={help} closeLabel={copy('closeHelp')} />
        <ActionButton
          type="button"
          variant="secondary"
          autoFocus={autoFocus}
          onClick={openPicker}
          disabled={availableItems.length === 0}
        >
          {copy('addItem')}
        </ActionButton>
      </div>
      {selectedItems.length === 0 ? (
        <p className="relationship-empty">{copy('noValue')}</p>
      ) : (
        <ul className="relationship-list">
          {selectedItems.map((item) => (
            <li key={item.id}>
              <span>
                <strong>{item.id}</strong>
                <span>{item.label}</span>
              </span>
              <button
                type="button"
                className="relationship-remove"
                onClick={() =>
                  onChange(selectedIds.filter((id) => id !== item.id))
                }
              >
                {copy('removeItem')}
              </button>
            </li>
          ))}
        </ul>
      )}
      <p className="help-text">{copy('selectionHelp')}</p>
      {isAdding &&
        createPortal(
          <div
            className="dialog-backdrop"
            role="presentation"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setIsAdding(false);
            }}
          >
            <section
              className="panel relationship-picker-dialog"
              role="dialog"
              aria-modal="true"
              aria-label={label}
            >
              <div className="relationship-picker-panel-heading">
                <div>
                  <p className="eyebrow">{copy('addItem')}</p>
                  <h2>{label}</h2>
                </div>
              </div>
              <p className="muted">{copy('selectionHelp')}</p>
              {availableItems.length === 0 ? (
                <p className="muted">{copy('noAvailableItems')}</p>
              ) : (
                <div className="relationship-options">
                  {availableItems.map((item) => (
                    <label key={item.id}>
                      <input
                        type="checkbox"
                        checked={pendingIds.includes(item.id)}
                        onChange={(event) =>
                          setPendingIds((current) =>
                            event.target.checked
                              ? [...current, item.id]
                              : current.filter((id) => id !== item.id),
                          )
                        }
                      />
                      <span>
                        <strong>{item.id}</strong> {item.label}
                      </span>
                    </label>
                  ))}
                </div>
              )}
              <div className="dialog-actions">
                <ActionButton
                  type="button"
                  variant="secondary"
                  onClick={() => setIsAdding(false)}
                >
                  {copy('cancel')}
                </ActionButton>
                <ActionButton
                  type="button"
                  onClick={() => {
                    onChange([...selectedIds, ...pendingIds]);
                    setIsAdding(false);
                  }}
                  disabled={pendingIds.length === 0}
                >
                  {copy('addSelected')}
                </ActionButton>
              </div>
            </section>
          </div>,
          document.body,
        )}
    </div>
  );
}
