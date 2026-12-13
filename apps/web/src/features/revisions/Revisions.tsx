import type { Project } from '@srs/domain';
import { useTranslation } from '../../shared/i18n';
import { ActionButton, PageHeader } from '../../shared/ui';

export function Revisions({
  project,
  download,
}: {
  project: Project;
  download: (content: string, filename: string, type: string) => void;
}) {
  const { t } = useTranslation();
  return (
    <>
      <PageHeader eyebrow={t('immutableSnapshots')} title={t('exportSaved')} />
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
                {t('downloadMarkdown')}
              </ActionButton>
            </div>
          ))
        )}
      </section>
    </>
  );
}
