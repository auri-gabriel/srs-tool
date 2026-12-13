import {
  validateProject,
  type Project,
  type VerificationMethod,
  type VerificationStatus,
} from '@srs/domain';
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
  project: Project;
  findings: ReturnType<typeof validateProject>;
  updateProject: (changes: Partial<Project>) => void;
  addVerificationRecord: () => void;
  addWaiver: (ruleId: string, location: string) => void;
  onOpenRequirement: (requirementId: string, field: RequirementField) => void;
}) {
  const { t } = useTranslation();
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
                    {finding.suggestion}
                  </p>
                </div>
                {!finding.waived && (
                  <ActionButton
                    variant="secondary"
                    className="small-button"
                    onClick={() => addWaiver(finding.ruleId, finding.location)}
                  >
                    {t('recordWaiver')}
                  </ActionButton>
                )}
                {finding.waived && (
                  <span className="waived-label">{t('waived')}</span>
                )}
                {fieldForFinding(finding.ruleId) &&
                  project.requirements.some(
                    (requirement) => requirement.id === finding.location,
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
        <div className="section-heading">
          <div>
            <h3>{t('verificationRecords')}</h3>
            <p className="muted">{t('keepEvidence')}</p>
          </div>
          <ActionButton variant="secondary" onClick={addVerificationRecord}>
            {t('addRecord')}
          </ActionButton>
        </div>
        {project.verificationRecords.length === 0 ? (
          <p className="muted">{t('noRecords')}</p>
        ) : (
          project.verificationRecords.map((record, index) => (
            <div className="verification-row" key={record.id}>
              <strong>{record.id}</strong>
              <div className="form-control-with-help">
                <input
                  aria-label={`${t('verificationTitleField')} ${index + 1}`}
                  value={record.title}
                  onChange={(event) =>
                    updateProject({
                      verificationRecords: project.verificationRecords.map(
                        (item) =>
                          item.id === record.id
                            ? { ...item, title: event.target.value }
                            : item,
                      ),
                    })
                  }
                />
                <FieldHelpButton
                  label={t('verificationTitleField')}
                  help={t('helpVerificationTitle')}
                  closeLabel={t('closeHelp')}
                />
              </div>
              <div className="form-control-with-help">
                <select
                  aria-label={`${t('verificationMethodField')} ${index + 1}`}
                  value={record.method}
                  onChange={(event) =>
                    updateProject({
                      verificationRecords: project.verificationRecords.map(
                        (item) =>
                          item.id === record.id
                            ? {
                                ...item,
                                method: event.target
                                  .value as VerificationMethod,
                              }
                            : item,
                      ),
                    })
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
              <div className="form-control-with-help">
                <select
                  aria-label={`${t('verificationStatusField')} ${index + 1}`}
                  value={record.status}
                  onChange={(event) =>
                    updateProject({
                      verificationRecords: project.verificationRecords.map(
                        (item) =>
                          item.id === record.id
                            ? {
                                ...item,
                                status: event.target
                                  .value as VerificationStatus,
                              }
                            : item,
                      ),
                    })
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
            </div>
          ))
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
