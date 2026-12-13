import { useTranslation } from '../../shared/i18n';
import { PageHeader } from '../../shared/ui';

export function Help() {
  const { t } = useTranslation();
  return (
    <>
      <PageHeader eyebrow={t('help')} title={t('helpTitle')} />
      <section className="panel help-introduction">
        <p>{t('helpIntro')}</p>
      </section>
      <div className="help-grid">
        <section className="panel">
          <h3>{t('helpWorkflow')}</h3>
          <ol>
            <li>{t('helpStepOne')}</li>
            <li>{t('helpStepTwo')}</li>
            <li>{t('helpStepThree')}</li>
            <li>{t('helpStepFour')}</li>
          </ol>
        </section>
        <section className="panel">
          <h3>{t('goodRequirement')}</h3>
          <p className="good-example">{t('goodRequirementExample')}</p>
          <p className="muted">{t('goodRequirementExplanation')}</p>
        </section>
      </div>
      <section className="panel">
        <h3>{t('requirementTips')}</h3>
        <ul>
          <li>{t('tipOne')}</li>
          <li>{t('tipTwo')}</li>
          <li>{t('tipThree')}</li>
          <li>{t('tipFour')}</li>
        </ul>
      </section>
    </>
  );
}
