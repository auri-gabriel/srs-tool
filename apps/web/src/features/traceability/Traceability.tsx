import {
  validateProject,
  type Project,
  type VerificationMethod,
  type VerificationRecord,
  type VerificationStatus,
} from '@srs/domain';
import { useState, type ReactNode } from 'react';
import { ChevronRight } from 'lucide-react';
import { FilePlus, Plus, Trash2 } from 'lucide-react';
import { useTranslation, type Translation } from '../../shared/i18n';
import type { RequirementField } from '../requirements/requirementFields';
import { ActionButton, FieldHelpButton, PageHeader } from '../../shared/ui';

function localizedFindingMessage(
  finding: ReturnType<typeof validateProject>[number],
  t: Translation,
): string {
  switch (finding.ruleId) {
    case 'REQ-VERIFICATION':
      return t('missingVerification');
    case 'REQ-ACCEPTANCE':
      return t('missingAcceptance');
    case 'REQ-SOURCE':
      return t('missingSource');
    case 'REQ-CONTENT':
      return finding.location === 'Project'
        ? t('projectTitleRequired')
        : t('missingContent');
    case 'LINK-CYCLE':
      return t('cycleDetected');
    case 'LINK-DANGLING':
      return t('danglingLink');
    default:
      return finding.message;
  }
}

function localizedSuggestion(ruleId: string, t: Translation): string {
  switch (ruleId) {
    case 'REQ-CONTENT':
      return t('suggestionContent');
    case 'REQ-SOURCE':
      return t('suggestionSource');
    case 'REQ-ACCEPTANCE':
      return t('suggestionAcceptance');
    case 'REQ-VERIFICATION':
      return t('suggestionVerification');
    case 'LINK-DANGLING':
      return t('suggestionDangling');
    case 'LINK-CYCLE':
      return t('suggestionCycle');
    default:
      return '';
  }
}

function fieldForFinding(ruleId: string): RequirementField | undefined {
  switch (ruleId) {
    case 'REQ-CONTENT':
      return 'title';
    case 'REQ-SOURCE':
      return 'source';
    case 'REQ-ACCEPTANCE':
      return 'acceptanceCriteria';
    case 'REQ-VERIFICATION':
      return 'verificationMethod';
    case 'LINK-DANGLING':
    case 'LINK-CYCLE':
      return 'relatedRequirementIds';
    default:
      return undefined;
  }
}

export function Traceability({
  project,
  findings,
  updateProject,
  addVerificationRecord,
  addWaiver,
  onOpenRequirement,
}: {
  readonly project: Project;
  readonly findings: ReturnType<typeof validateProject>;
  readonly updateProject: (changes: Partial<Project>) => void;
  readonly addVerificationRecord: () => string;
  readonly addWaiver: (ruleId: string, location: string) => string | undefined;
  readonly onOpenRequirement: (
    requirementId: string,
    field: RequirementField,
  ) => void;
}) {
  const { t } = useTranslation();
  const [recordId, setRecordId] = useState<string>();
  const record = project.verificationRecords.find(({ id }) => id === recordId);
  return (
    <>
      <PageHeader eyebrow={t('qualityCoverage')} title={t('reviewEvidence')} />
      <section className="panel">
        <div className="section-heading">
          <div>
            <h3>{t('automatedFindings')}</h3>
            <p className="muted">{t('automatedHelp')}</p>
          </div>
        </div>
        {findings.length === 0 ? (
          <p className="success">{t('allChecksPass')}</p>
        ) : (
          <div className="findings">
            {findings.map((finding) => (
              <article
                className={`finding ${finding.severity}`}
                key={finding.id}
              >
                <strong>{t(finding.severity)}</strong>
                <div>
                  <b>{localizedFindingMessage(finding, t)}</b>
                  <p>
                    {t('rule')} {finding.ruleId} v{finding.ruleVersion} ·{' '}
                    {t('location')} {finding.location} · {t('suggestion')}:{' '}
                    {localizedSuggestion(finding.ruleId, t) ||
                      finding.suggestion}
                  </p>
                </div>
                {!finding.waived && (
                  <ActionButton
                    variant="secondary"
                    className="small-button"
                    onClick={() => addWaiver(finding.ruleId, finding.location)}
                  >
                    <FilePlus size={16} aria-hidden="true" />
                    {t('recordWaiver')}
                  </ActionButton>
                )}
                {finding.waived && (
                  <span className="waived-label">{t('waived')}</span>
                )}
                {fieldForFinding(finding.ruleId) &&
                  project.requirements.some(
                    (item) => item.id === finding.location,
                  ) && (
                    <ActionButton
                      variant="secondary"
                      className="small-button"
                      onClick={() =>
                        onOpenRequirement(
                          finding.location,
                          fieldForFinding(finding.ruleId)!,
                        )
                      }
                    >
                      {t('quickFix')}
                    </ActionButton>
                  )}
              </article>
            ))}
          </div>
        )}
      </section>
      <section className="panel">
        {record ? (
          <VerificationEditor
            record={record}
            project={project}
            onBack={() => setRecordId(undefined)}
            onDelete={() => {
              updateProject({
                verificationRecords: project.verificationRecords.filter(
                  (item) => item.id !== record.id,
                ),
                requirements: project.requirements.map((item) => ({
                  ...item,
                  verificationRecordIds: item.verificationRecordIds.filter(
                    (id) => id !== record.id,
                  ),
                })),
              });
              setRecordId(undefined);
            }}
            onUpdate={(changes) =>
              updateRecord(project, record.id, changes, updateProject)
            }
            onRequirementsChange={(requirementIds) =>
              updateProject({
                requirements: project.requirements.map((requirement) => {
                  const selected = requirementIds.includes(requirement.id);
                  const linked = requirement.verificationRecordIds.includes(
                    record.id,
                  );
                  if (selected === linked) return requirement;
                  return {
                    ...requirement,
                    verificationRecordIds: selected
                      ? [...requirement.verificationRecordIds, record.id]
                      : requirement.verificationRecordIds.filter(
                          (id) => id !== record.id,
                        ),
                  };
                }),
              })
            }
          />
        ) : (
          <EntryRegister
            title={t('verificationRecords')}
            help={t('keepEvidence')}
            addLabel={t('addRecord')}
            onAdd={() => setRecordId(addVerificationRecord())}
            empty={t('noRecords')}
            entries={project.verificationRecords.map((item) => ({
              id: item.id,
              summary: item.title || t('noValue'),
            }))}
            onSelect={setRecordId}
          />
        )}
      </section>
      <section className="panel">
        <h3>{t('traceabilityMatrix')}</h3>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>{t('requirement')}</th>
                <th>{t('needs')}</th>
                <th>{t('verification')}</th>
                <th>{t('coverage')}</th>
              </tr>
            </thead>
            <tbody>
              {project.requirements.map((item) => (
                <tr key={item.id}>
                  <th>{item.id}</th>
                  <td>{item.needIds.join(', ') || t('missing')}</td>
                  <td>
                    {item.verificationMethod
                      ? t(item.verificationMethod)
                      : t('missing')}
                  </td>
                  <td>
                    {item.needIds.length > 0 && item.verificationMethod
                      ? t('covered')
                      : t('incomplete')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

function EntryRegister({
  title,
  help,
  addLabel,
  onAdd,
  empty,
  entries,
  onSelect,
}: {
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
          <h3>{title}</h3>
          <p className="muted">{help}</p>
        </div>
        <ActionButton variant="secondary" onClick={onAdd}>
          <Plus size={16} aria-hidden="true" />
          {addLabel}
        </ActionButton>
      </div>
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

function VerificationEditor({
  record,
  project,
  onBack,
  onDelete,
  onUpdate,
  onRequirementsChange,
}: {
  readonly record: VerificationRecord;
  readonly project: Project;
  readonly onBack: () => void;
  readonly onDelete: () => void;
  readonly onUpdate: (changes: Partial<VerificationRecord>) => void;
  readonly onRequirementsChange: (requirementIds: readonly string[]) => void;
}) {
  const { t } = useTranslation();
  const selectedRequirementIds = project.requirements
    .filter((requirement) =>
      requirement.verificationRecordIds.includes(record.id),
    )
    .map((requirement) => requirement.id);
  return (
    <EditorShell
      title={`${t('verificationRecords')} · ${record.id}`}
      onBack={onBack}
      onDelete={onDelete}
    >
      <label>
        {t('verificationTitleField')}
        <div className="form-control-with-help">
          <input
            value={record.title}
            onChange={(event) => onUpdate({ title: event.target.value })}
          />
          <FieldHelpButton
            label={t('verificationTitleField')}
            help={t('helpVerificationTitle')}
            closeLabel={t('closeHelp')}
          />
        </div>
      </label>
      <label>
        {t('verificationMethodField')}
        <div className="form-control-with-help">
          <select
            value={record.method}
            onChange={(event) =>
              onUpdate({ method: event.target.value as VerificationMethod })
            }
          >
            <option value="test">{t('test')}</option>
            <option value="inspection">{t('inspection')}</option>
            <option value="analysis">{t('analysis')}</option>
            <option value="demonstration">{t('demonstration')}</option>
          </select>
          <FieldHelpButton
            label={t('verificationMethodField')}
            help={t('helpVerificationMethod')}
            closeLabel={t('closeHelp')}
          />
        </div>
      </label>
      <label>
        {t('verificationStatusField')}
        <div className="form-control-with-help">
          <select
            value={record.status}
            onChange={(event) =>
              onUpdate({ status: event.target.value as VerificationStatus })
            }
          >
            <option value="planned">{t('planned')}</option>
            <option value="passed">{t('passed')}</option>
            <option value="failed">{t('failed')}</option>
            <option value="blocked">{t('blocked')}</option>
          </select>
          <FieldHelpButton
            label={t('verificationStatusField')}
            help={t('helpVerificationStatus')}
            closeLabel={t('closeHelp')}
          />
        </div>
      </label>
      <label>
        {t('verificationEvidenceField')}
        <div className="form-control-with-help">
          <textarea
            rows={4}
            value={record.evidence}
            onChange={(event) => onUpdate({ evidence: event.target.value })}
            placeholder={t('verificationEvidenceField')}
          />
          <FieldHelpButton
            label={t('verificationEvidenceField')}
            help={t('helpVerificationEvidence')}
            closeLabel={t('closeHelp')}
          />
        </div>
      </label>
      <label>
        {t('verificationRequirements')}
        <div className="form-control-with-help">
          <select
            multiple
            value={selectedRequirementIds}
            onChange={(event) =>
              onRequirementsChange(
                [...event.target.selectedOptions].map((option) => option.value),
              )
            }
          >
            {project.requirements.map((requirement) => (
              <option key={requirement.id} value={requirement.id}>
                {requirement.id} — {requirement.title || t('noValue')}
              </option>
            ))}
          </select>
          <FieldHelpButton
            label={t('verificationRequirements')}
            help={t('helpVerificationRequirements')}
            closeLabel={t('closeHelp')}
          />
        </div>
        <p className="help-text">{t('selectionHelp')}</p>
      </label>
    </EditorShell>
  );
}

function updateRecord(
  project: Project,
  recordId: string,
  changes: Partial<VerificationRecord>,
  updateProject: (changes: Partial<Project>) => void,
) {
  updateProject({
    verificationRecords: project.verificationRecords.map((item) =>
      item.id === recordId ? { ...item, ...changes } : item,
    ),
  });
}

function EditorShell({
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
