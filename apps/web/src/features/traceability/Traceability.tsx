import {
  validateProject,
  type Project,
  type VerificationMethod,
  type VerificationStatus,
} from '@srs/domain';
import { useTranslation, type Translation } from '../../shared/i18n';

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

export function Traceability({
  project,
  findings,
  updateProject,
  addVerificationRecord,
  addWaiver,
}: {
  project: Project;
  findings: ReturnType<typeof validateProject>;
  updateProject: (changes: Partial<Project>) => void;
  addVerificationRecord: () => void;
  addWaiver: (ruleId: string, location: string) => void;
}) {
  const { t } = useTranslation();
  return (
    <>
      <div className="page-heading">
        <div>
          <p className="eyebrow">{t('qualityCoverage')}</p>
          <h2>{t('reviewEvidence')}</h2>
        </div>
      </div>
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
                <strong>{finding.severity}</strong>
                <div>
                  <b>{localizedFindingMessage(finding, t)}</b>
                  <p>
                    {t('rule')} {finding.ruleId} v{finding.ruleVersion} ·{' '}
                    {t('location')} {finding.location} · {t('suggestion')}:{' '}
                    {finding.suggestion}
                  </p>
                </div>
                {!finding.waived && (
                  <button
                    className="small-button secondary"
                    onClick={() => addWaiver(finding.ruleId, finding.location)}
                  >
                    {t('recordWaiver')}
                  </button>
                )}
                {finding.waived && (
                  <span className="waived-label">{t('waived')}</span>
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
          <button className="secondary" onClick={addVerificationRecord}>
            {t('addRecord')}
          </button>
        </div>
        {project.verificationRecords.length === 0 ? (
          <p className="muted">{t('noRecords')}</p>
        ) : (
          project.verificationRecords.map((record, index) => (
            <div className="verification-row" key={record.id}>
              <strong>{record.id}</strong>
              <input
                aria-label={`Verification ${index + 1} title`}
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
              <select
                aria-label={`Verification ${index + 1} method`}
                value={record.method}
                onChange={(event) =>
                  updateProject({
                    verificationRecords: project.verificationRecords.map(
                      (item) =>
                        item.id === record.id
                          ? {
                              ...item,
                              method: event.target.value as VerificationMethod,
                            }
                          : item,
                    ),
                  })
                }
              >
                <option value="test">Test</option>
                <option value="inspection">Inspection</option>
                <option value="analysis">Analysis</option>
                <option value="demonstration">Demonstration</option>
              </select>
              <select
                aria-label={`Verification ${index + 1} status`}
                value={record.status}
                onChange={(event) =>
                  updateProject({
                    verificationRecords: project.verificationRecords.map(
                      (item) =>
                        item.id === record.id
                          ? {
                              ...item,
                              status: event.target.value as VerificationStatus,
                            }
                          : item,
                    ),
                  })
                }
              >
                <option value="planned">Planned</option>
                <option value="passed">Passed</option>
                <option value="failed">Failed</option>
                <option value="blocked">Blocked</option>
              </select>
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
                  <td>{item.needIds.join(', ') || 'Missing'}</td>
                  <td>{item.verificationMethod ?? 'Missing'}</td>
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
