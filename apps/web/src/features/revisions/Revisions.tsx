import type { Project } from '@srs/domain';
import { Download, FileDown, Save } from 'lucide-react';
import { useTranslation } from '../../shared/i18n';
import { ActionButton, PageHeader } from '../../shared/ui';

export function Revisions({
  project,
  download,
  onExport,
  onSaveRevision,
}: {
  project: Project;
  download: (content: string, filename: string, type: string) => void;
  onExport: () => void;
  onSaveRevision: () => void;
}) {
  const { t } = useTranslation();
  return (
    <>
      <PageHeader
        eyebrow={t('immutableSnapshots')}
        title={t('exportSaved')}
        actions={
          <>
            <ActionButton variant="secondary" onClick={onExport}>
              <FileDown size={16} aria-hidden="true" />
              {t('exportMarkdown')}
            </ActionButton>
            <ActionButton onClick={onSaveRevision}>
              <Save size={16} aria-hidden="true" />
              {t('saveRevision')}
            </ActionButton>
          </>
        }
      />
      <section className="panel">
        {project.revisions.length === 0 ? (
          <p className="muted">{t('noRevisions')}</p>
        ) : (
          project.revisions.map((revision) => (
            <div className="revision-row" key={revision.id}>
              <div>
                <strong>{revision.label}</strong>
                <small>{new Date(revision.createdAt).toLocaleString()}</small>
              </div>
              <ActionButton
                variant="secondary"
                onClick={() =>
                  download(
                    revision.markdown,
                    `${revision.id}.md`,
                    'text/markdown',
                  )
                }
              >
                <Download size={16} aria-hidden="true" />
                {t('downloadMarkdown')}
              </ActionButton>
            </div>
          ))
        )}
      </section>
    </>
  );
}
