import {
  type Project,
  type ReviewDecision,
  type RuleWaiver,
} from '@srs/domain';
import { useState, type ReactNode } from 'react';
import { ChevronRight } from 'lucide-react';
import { Plus, Trash2 } from 'lucide-react';
import { useTranslation } from '../../shared/i18n';
import { ActionButton, FieldHelpButton, PageHeader } from '../../shared/ui';

export function Reviews({
  project,
  updateProject,
  addReviewDecision,
  addWaiver,
}: {
  readonly project: Project;
  readonly updateProject: (changes: Partial<Project>) => void;
  readonly addReviewDecision: () => string;
  readonly addWaiver: (ruleId: string, location: string) => string | undefined;
}) {
  const { t } = useTranslation();
  const [reviewId, setReviewId] = useState<string>();
  const [waiverId, setWaiverId] = useState<string>();
  const review = project.reviewDecisions.find(({ id }) => id === reviewId);
  const waiver = project.waivers.find(({ id }) => id === waiverId);
  return (
    <>
      <PageHeader
        eyebrow={t('humanReview')}
        title={t('recordDecisions')}
        actions={
          <ActionButton onClick={() => setReviewId(addReviewDecision())}>
            <Plus size={16} aria-hidden="true" />
            {t('addReviewDecision')}
          </ActionButton>
        }
      />
      <section className="panel">
        {review ? (
          <ReviewEditor
            review={review}
            project={project}
            onBack={() => setReviewId(undefined)}
            onDelete={() => {
              updateProject({
                reviewDecisions: project.reviewDecisions.filter(
                  (item) => item.id !== review.id,
                ),
              });
              setReviewId(undefined);
            }}
            onUpdate={(changes) =>
              updateProject({
                reviewDecisions: project.reviewDecisions.map((item) =>
                  item.id === review.id ? { ...item, ...changes } : item,
                ),
              })
            }
          />
        ) : (
          <EntryRegister
            title={t('reviewDecisions')}
            help={t('reviewHelp')}
            addLabel={t('addReviewDecision')}
            onAdd={() => setReviewId(addReviewDecision())}
            empty={t('noReview')}
            entries={project.reviewDecisions.map((item) => ({
              id: item.id,
              summary: item.reviewer || t('noValue'),
            }))}
            onSelect={setReviewId}
          />
        )}
      </section>
      <section className="panel">
        {waiver ? (
          <WaiverEditor
            waiver={waiver}
            onBack={() => setWaiverId(undefined)}
            onDelete={() => {
              updateProject({
                waivers: project.waivers.filter(
                  (item) => item.id !== waiver.id,
                ),
              });
              setWaiverId(undefined);
            }}
            onUpdate={(changes) =>
              updateProject({
                waivers: project.waivers.map((item) =>
                  item.id === waiver.id ? { ...item, ...changes } : item,
                ),
              })
            }
          />
        ) : (
          <EntryRegister
            title={t('ruleWaivers')}
            help={t('waiverHelp')}
            empty={t('noWaivers')}
            entries={project.waivers.map((item) => ({
              id: item.id,
              summary: `${item.ruleId} · ${item.location}`,
            }))}
            onSelect={setWaiverId}
          />
        )}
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
  readonly addLabel?: string;
  readonly onAdd?: () => void;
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
        {addLabel && onAdd && (
          <ActionButton variant="secondary" onClick={onAdd}>
            <Plus size={16} aria-hidden="true" />
            {addLabel}
          </ActionButton>
        )}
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

function ReviewEditor({
  review,
  project,
  onBack,
  onDelete,
  onUpdate,
}: {
  readonly review: ReviewDecision;
  readonly project: Project;
  readonly onBack: () => void;
  readonly onDelete: () => void;
  readonly onUpdate: (changes: Partial<ReviewDecision>) => void;
}) {
  const { t } = useTranslation();
  return (
    <EditorShell
      title={`${t('reviewerField')} · ${review.id}`}
      onBack={onBack}
      onDelete={onDelete}
    >
      <label>
        {t('reviewerField')}
        <div className="form-control-with-help">
          <input
            value={review.reviewer}
            placeholder={t('reviewer')}
            onChange={(event) => onUpdate({ reviewer: event.target.value })}
          />
          <FieldHelpButton
            label={t('reviewerField')}
            help={t('helpReviewer')}
            closeLabel={t('closeHelp')}
          />
        </div>
      </label>
      <label>
        {t('reviewTarget')}
        <div className="form-control-with-help">
          <select
            value={review.requirementId ?? ''}
            onChange={(event) =>
              onUpdate({ requirementId: event.target.value || undefined })
            }
          >
            <option value="">{t('project')}</option>
            {project.requirements.map((item) => (
              <option key={item.id} value={item.id}>
                {item.id}
              </option>
            ))}
          </select>
          <FieldHelpButton
            label={t('reviewTarget')}
            help={t('helpReviewTarget')}
            closeLabel={t('closeHelp')}
          />
        </div>
      </label>
      <label>
        {t('decisionField')}
        <div className="form-control-with-help">
          <select
            value={review.decision}
            onChange={(event) =>
              onUpdate({
                decision: event.target.value as ReviewDecision['decision'],
              })
            }
          >
            <option value="accepted">{t('accepted')}</option>
            <option value="rejected">{t('rejected')}</option>
            <option value="needs-change">{t('needsChange')}</option>
          </select>
          <FieldHelpButton
            label={t('decisionField')}
            help={t('helpDecision')}
            closeLabel={t('closeHelp')}
          />
        </div>
      </label>
      <label>
        {t('rationaleField')}
        <div className="form-control-with-help">
          <textarea
            rows={5}
            value={review.rationale}
            placeholder={t('rationale')}
            onChange={(event) => onUpdate({ rationale: event.target.value })}
          />
          <FieldHelpButton
            label={t('rationaleField')}
            help={t('helpReviewRationale')}
            closeLabel={t('closeHelp')}
          />
        </div>
      </label>
    </EditorShell>
  );
}

function WaiverEditor({
  waiver,
  onBack,
  onDelete,
  onUpdate,
}: {
  readonly waiver: RuleWaiver;
  readonly onBack: () => void;
  readonly onDelete: () => void;
  readonly onUpdate: (changes: Partial<RuleWaiver>) => void;
}) {
  const { t } = useTranslation();
  return (
    <EditorShell
      title={`${t('ruleWaivers')} · ${waiver.id}`}
      onBack={onBack}
      onDelete={onDelete}
    >
      <label>
        {t('waiverRationaleField')}
        <div className="form-control-with-help">
          <textarea
            rows={5}
            value={waiver.rationale}
            onChange={(event) => onUpdate({ rationale: event.target.value })}
          />
          <FieldHelpButton
            label={t('waiverRationaleField')}
            help={t('helpWaiver')}
            closeLabel={t('closeHelp')}
          />
        </div>
      </label>
    </EditorShell>
  );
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
