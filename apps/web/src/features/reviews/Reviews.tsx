import { type Project, type ReviewDecision } from '@srs/domain';
import { useTranslation } from '../../shared/i18n';
import { ActionButton, PageHeader } from '../../shared/ui';

export function Reviews({
  project,
  updateProject,
  addReviewDecision,
}: {
  project: Project;
  updateProject: (changes: Partial<Project>) => void;
  addReviewDecision: () => void;
}) {
  const { t } = useTranslation();
  return (
    <>
      <PageHeader
        eyebrow={t('humanReview')}
        title={t('recordDecisions')}
        actions={
          <ActionButton onClick={addReviewDecision}>
            {t('addReviewDecision')}
          </ActionButton>
        }
      />
      <section className="panel">
        <p className="muted">{t('reviewHelp')}</p>
        {project.reviewDecisions.length === 0 ? (
          <p className="muted">{t('noReview')}</p>
        ) : (
          project.reviewDecisions.map((review, index) => (
            <div className="review-row" key={review.id}>
              <strong>{review.id}</strong>
              <input
                aria-label={`${t('reviewerField')} ${index + 1}`}
                value={review.reviewer}
                placeholder={t('reviewer')}
                onChange={(event) =>
                  updateProject({
                    reviewDecisions: project.reviewDecisions.map((item) =>
                      item.id === review.id
                        ? { ...item, reviewer: event.target.value }
                        : item,
                    ),
                  })
                }
              />
              <select
                aria-label={`${t('reviewTarget')} ${index + 1}`}
                value={review.requirementId ?? ''}
                onChange={(event) =>
                  updateProject({
                    reviewDecisions: project.reviewDecisions.map((item) =>
                      item.id === review.id
                        ? {
                            ...item,
                            requirementId: event.target.value || undefined,
                          }
                        : item,
                    ),
                  })
                }
              >
                <option value="">{t('project')}</option>
                {project.requirements.map((requirement) => (
                  <option key={requirement.id} value={requirement.id}>
                    {requirement.id}
                  </option>
                ))}
              </select>
              <select
                aria-label={`${t('decisionField')} ${index + 1}`}
                value={review.decision}
                onChange={(event) =>
                  updateProject({
                    reviewDecisions: project.reviewDecisions.map((item) =>
                      item.id === review.id
                        ? {
                            ...item,
                            decision: event.target
                              .value as ReviewDecision['decision'],
                          }
                        : item,
                    ),
                  })
                }
              >
                <option value="accepted">{t('accepted')}</option>
                <option value="rejected">{t('rejected')}</option>
                <option value="needs-change">{t('needsChange')}</option>
              </select>
              <textarea
                aria-label={`${t('rationaleField')} ${index + 1}`}
                rows={2}
                value={review.rationale}
                placeholder={t('rationale')}
                onChange={(event) =>
                  updateProject({
                    reviewDecisions: project.reviewDecisions.map((item) =>
                      item.id === review.id
                        ? { ...item, rationale: event.target.value }
                        : item,
                    ),
                  })
                }
              />
            </div>
          ))
        )}
      </section>
      <section className="panel">
        <h3>{t('ruleWaivers')}</h3>
        {project.waivers.length === 0 ? (
          <p className="muted">{t('noWaivers')}</p>
        ) : (
          project.waivers.map((waiver, index) => (
            <div className="waiver-row" key={waiver.id}>
              <strong>{waiver.ruleId}</strong>
              <span>{waiver.location}</span>
              <input
                aria-label={`${t('waiverRationaleField')} ${index + 1}`}
                value={waiver.rationale}
                onChange={(event) =>
                  updateProject({
                    waivers: project.waivers.map((item) =>
                      item.id === waiver.id
                        ? { ...item, rationale: event.target.value }
                        : item,
                    ),
                  })
                }
              />
            </div>
          ))
        )}
      </section>
    </>
  );
}
