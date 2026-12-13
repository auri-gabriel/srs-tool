import type { Project } from '@srs/domain';
import { useTranslation } from '../../shared/i18n';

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
      <div className="page-heading">
        <div>
          <p className="eyebrow">{t('immutableSnapshots')}</p>
          <h2>{t('exportSaved')}</h2>
        </div>
      </div>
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
              <button
                className="secondary"
                onClick={() =>
                  download(
                    revision.markdown,
                    `${revision.id}.md`,
                    'text/markdown',
                  )
                }
              >
                {t('downloadMarkdown')}
              </button>
            </div>
          ))
        )}
      </section>
    </>
  );
}
