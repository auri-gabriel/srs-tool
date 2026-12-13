import type {
  Project,
  Requirement,
  RequirementStatus,
  VerificationMethod,
} from '@srs/domain';
import { useState } from 'react';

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
  | 'verificationRecords';

export type RequirementCopy = (key: RequirementTranslationKey) => string;

type RequirementsProps = {
  readonly project: Project;
  readonly selected?: Requirement;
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
      <div className="page-heading">
        <div>
          <p className="eyebrow">{copy('requirementManagement')}</p>
          <h2>{copy('verifiableRequirements')}</h2>
        </div>
        <button onClick={onAdd}>{copy('addRequirement')}</button>
      </div>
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
                    <td>{item.title || 'Untitled requirement'}</td>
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
  onClose,
}: {
  readonly requirement: Requirement;
  readonly project: Project;
  readonly copy: RequirementCopy;
  readonly onUpdate: (changes: Partial<Requirement>) => void;
  readonly onDelete: () => void;
  readonly onClose: () => void;
}) {
  const [isDeleteConfirmationVisible, setIsDeleteConfirmationVisible] =
    useState(false);
  return (
    <div className="requirement-editor-view">
      <div className="editor-view-heading">
        <div>
          <button className="back-button" onClick={onClose}>
            ← {copy('backToRegister')}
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
      />
    </div>
  );
}

function RequirementForm({
  requirement,
  project,
  copy,
  onUpdate,
}: {
  readonly requirement: Requirement;
  readonly project: Project;
  readonly copy: RequirementCopy;
  readonly onUpdate: (changes: Partial<Requirement>) => void;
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
        {copy('title')}
        <input
          value={requirement.title}
          onChange={(event) => onUpdate({ title: event.target.value })}
        />
      </label>
      <label>
        {copy('statement')}
        <textarea
          rows={5}
          value={requirement.statement}
          onChange={(event) => onUpdate({ statement: event.target.value })}
          placeholder={copy('oneClearObligation')}
        />
      </label>
      <div className="two-col">
        <label>
          {copy('type')}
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
          {copy('priority')}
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
          {copy('status')}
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
          {copy('verification')}
          <select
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
        {copy('source')}
        <input
          value={requirement.source}
          onChange={(event) => onUpdate({ source: event.target.value })}
          placeholder={copy('sourcePlaceholder')}
        />
      </label>
      <label>
        {copy('acceptanceCriteria')}
        <textarea
          rows={3}
          value={requirement.acceptanceCriteria}
          onChange={(event) =>
            onUpdate({ acceptanceCriteria: event.target.value })
          }
        />
      </label>
      <label>
        {copy('rationale')}
        <textarea
          rows={2}
          value={requirement.rationale}
          onChange={(event) => onUpdate({ rationale: event.target.value })}
        />
      </label>
      <label>
        {copy('stakeholderNeeds')}
        <select
          multiple
          value={requirement.needIds}
          onChange={(event) =>
            onUpdate({
              needIds: [...event.target.selectedOptions].map(
                (option) => option.value,
              ),
            })
          }
        >
          {project.needs.map((need) => (
            <option key={need.id} value={need.id}>
              {need.id} — {need.statement}
            </option>
          ))}
        </select>
      </label>
      <p className="help-text">{copy('selectionHelp')}</p>
      <label>
        {copy('relatedRequirements')}
        <select
          multiple
          value={requirement.relatedRequirementIds}
          onChange={(event) =>
            onUpdate({
              relatedRequirementIds: [...event.target.selectedOptions].map(
                (option) => option.value,
              ),
            })
          }
        >
          {project.requirements
            .filter((item) => item.id !== requirement.id)
            .map((item) => (
              <option key={item.id} value={item.id}>
                {item.id} — {item.title || 'Untitled requirement'}
              </option>
            ))}
        </select>
      </label>
      <label>
        {copy('verificationRecords')}
        <select
          multiple
          value={requirement.verificationRecordIds}
          onChange={(event) =>
            onUpdate({
              verificationRecordIds: [...event.target.selectedOptions].map(
                (option) => option.value,
              ),
            })
          }
        >
          {project.verificationRecords.map((record) => (
            <option key={record.id} value={record.id}>
              {record.id} — {record.title}
            </option>
          ))}
        </select>
      </label>
    </section>
  );
}
