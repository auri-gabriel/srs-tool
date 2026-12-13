import type { ValidationFinding } from '@srs/domain';
import { Download, RotateCcw } from 'lucide-react';
import { ActionButton } from '../../shared/ui';

type ExportCopy = (key: ExportTranslationKey) => string;
const localizeFinding = (
  finding: ValidationFinding,
  copy: ExportCopy,
): string => {
  switch (finding.ruleId) {
    case 'REQ-VERIFICATION':
      return copy('missingVerification');
    case 'REQ-ACCEPTANCE':
      return copy('missingAcceptance');
    case 'REQ-SOURCE':
      return copy('missingSource');
    case 'REQ-CONTENT':
      return finding.location === 'Project'
        ? copy('projectTitleRequired')
        : copy('missingContent');
    case 'LINK-CYCLE':
      return copy('cycleDetected');
    case 'LINK-DANGLING':
      return copy('danglingLink');
    default:
      return finding.message;
  }
};

const localizeSuggestion = (
  finding: ValidationFinding,
  copy: ExportCopy,
): string => {
  switch (finding.ruleId) {
    case 'REQ-CONTENT':
      return copy('suggestionContent');
    case 'REQ-SOURCE':
      return copy('suggestionSource');
    case 'REQ-ACCEPTANCE':
      return copy('suggestionAcceptance');
    case 'REQ-VERIFICATION':
      return copy('suggestionVerification');
    case 'LINK-DANGLING':
      return copy('suggestionDangling');
    case 'LINK-CYCLE':
      return copy('suggestionCycle');
    default:
      return finding.suggestion;
  }
};

type ExportTranslationKey =
  | 'exportReviewTitle'
  | 'exportReviewHelp'
  | 'exportFindings'
  | 'noExportFindings'
  | 'cancelExport'
  | 'downloadAnyway'
  | 'waived'
  | 'error'
  | 'warning'
  | 'advisory'
  | 'missingVerification'
  | 'missingAcceptance'
  | 'missingSource'
  | 'projectTitleRequired'
  | 'missingContent'
  | 'cycleDetected'
  | 'danglingLink'
  | 'suggestionContent'
  | 'suggestionSource'
  | 'suggestionAcceptance'
  | 'suggestionVerification'
  | 'suggestionDangling'
  | 'suggestionCycle';

export function ExportReviewDialog({
  findings,
  copy,
  onCancel,
  onConfirm,
}: {
  readonly findings: readonly ValidationFinding[];
  readonly copy: ExportCopy;
  readonly onCancel: () => void;
  readonly onConfirm: () => void;
}) {
  return (
    <div className="dialog-backdrop" role="presentation">
      <section
        className="panel export-review-dialog"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="export-review-title"
      >
        <div className="section-heading">
          <div>
            <p className="eyebrow">{copy('exportReviewTitle')}</p>
            <h2 id="export-review-title">{copy('exportReviewTitle')}</h2>
          </div>
          <span className="status-pill">
            {findings.length} {copy('exportFindings')}
          </span>
        </div>
        <p className="muted">{copy('exportReviewHelp')}</p>
        {findings.length === 0 ? (
          <p className="success">{copy('noExportFindings')}</p>
        ) : (
          <div className="findings export-findings">
            {findings.map((finding) => (
              <article
                className={`finding ${finding.severity}`}
                key={finding.id}
              >
                <strong>{copy(finding.severity)}</strong>
                <div>
                  <b>{localizeFinding(finding, copy)}</b>
                  <p>
                    {finding.ruleId} v{finding.ruleVersion} · {finding.location}
                    {' · '}
                    {localizeSuggestion(finding, copy)}
                  </p>
                </div>
                {finding.waived && (
                  <span className="waived-label">{copy('waived')}</span>
                )}
              </article>
            ))}
          </div>
        )}
        <div className="dialog-actions">
          <ActionButton variant="secondary" onClick={onCancel}>
            <RotateCcw size={16} aria-hidden="true" />
            {copy('cancelExport')}
          </ActionButton>
          <ActionButton onClick={onConfirm}>
            <Download size={16} aria-hidden="true" />
            {copy('downloadAnyway')}
          </ActionButton>
        </div>
      </section>
    </div>
  );
}
