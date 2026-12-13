import {
  createContext,
  StrictMode,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { createRoot } from 'react-dom/client';
import {
  createProjectDraft,
  createExampleProject,
  createRevision,
  serializeMarkdown,
  validateProject,
  type Project,
  type Requirement,
  type RequirementStatus,
  type RequirementType,
  type ReviewDecision,
  type VerificationMethod,
  type VerificationStatus,
} from '@srs/domain';
import {
  ProjectManagementScreen,
  type ProjectManagementCopy,
} from './features/projects/ProjectManagementScreen';
import {
  createLocalProject,
  loadProjects,
  saveProjects,
  upsertProject,
} from './features/projects/projectStore';
import {
  addReviewDecision as addReviewDecisionToProject,
  addRuleWaiver,
  addStakeholderNeed,
  addVerificationRecord as addVerificationRecordToProject,
  createRequirement,
  updateRequirement as updateRequirementInProject,
} from './features/editor/editorModel';
import './styles.css';

type Language = 'en' | 'pt-BR';
const translations = {
  en: {
    language: 'Language',
    workspace: 'SRS authoring workspace',
    document: 'Document',
    overview: 'Overview',
    requirements: 'Requirements',
    traceability: 'Traceability',
    reviews: 'Reviews',
    revisions: 'Revisions',
    exportMarkdown: 'Export Markdown',
    saveRevision: 'Save revision',
    exampleProject: 'Load example project',
    exampleLoaded: 'Example project loaded.',
    changesSaved: 'Changes are saved in this browser.',
    findings: 'findings',
    noFindings: 'No findings',
    projectContext: 'Project context',
    projectFrame: 'Start with a clear project frame.',
    localDraft: 'Local draft',
    projectTitle: 'Project title',
    scope: 'Scope',
    stakeholders: 'Stakeholders',
    glossary: 'Glossary',
    onePerLine: 'One item per line',
    traceabilityInputs: 'Traceability inputs',
    stakeholderNeeds: 'Stakeholder needs',
    addNeed: 'Add need',
    needHelp: 'Add the user or business needs that requirements must satisfy.',
    documentProfile: 'Document profile',
    orderedSections: 'Ordered sections',
    sectionPurpose: 'Section purpose or content',
    addSection: 'Add section',
    projectLifecycle: 'Project lifecycle',
    archivedProject: 'Archived project',
    activeProject: 'Active project',
    archivedHelp: 'Archived projects remain available for export and review.',
    restoreProject: 'Restore project',
    archiveProject: 'Archive project',
    requirementRegister: 'Requirement register',
    verifiableRequirements: 'Write requirements that can be verified.',
    addRequirement: 'Add requirement',
    noRequirements: 'No requirements yet.',
    firstRequirement:
      'Add your first requirement to begin traceable authoring.',
    requirementDetails: 'Requirement details',
    title: 'Title',
    statement: 'Statement',
    oneClearObligation: 'Use one clear, testable obligation.',
    type: 'Type',
    functional: 'Functional',
    quality: 'Quality',
    constraint: 'Constraint',
    priority: 'Priority',
    must: 'Must',
    should: 'Should',
    could: 'Could',
    status: 'Status',
    draft: 'Draft',
    review: 'Review',
    approved: 'Approved',
    rejected: 'Rejected',
    verification: 'Verification',
    selectMethod: 'Select method',
    test: 'Test',
    inspection: 'Inspection',
    analysis: 'Analysis',
    demonstration: 'Demonstration',
    source: 'Source',
    sourcePlaceholder: 'Stakeholder, contract, decision, or reference',
    acceptanceCriteria: 'Acceptance criteria',
    rationale: 'Rationale',
    relatedRequirements: 'Related requirements',
    verificationRecords: 'Verification records',
    selectionHelp: 'Use Ctrl or Command plus click to select multiple items.',
    qualityCoverage: 'Quality and coverage',
    reviewEvidence: 'Review the evidence behind the document.',
    automatedFindings: 'Validation findings',
    automatedHelp:
      'Automated checks support review. They do not prove standards conformance.',
    allChecksPass: 'All current deterministic checks pass.',
    recordWaiver: 'Record waiver',
    waived: 'Waived',
    addRecord: 'Add record',
    keepEvidence: 'Keep evidence separate from the requirement statement.',
    noRecords: 'No verification records yet.',
    traceabilityMatrix: 'Traceability matrix',
    requirement: 'Requirement',
    needs: 'Needs',
    coverage: 'Coverage',
    covered: 'Covered',
    incomplete: 'Incomplete',
    humanReview: 'Human review',
    recordDecisions: 'Record decisions and their evidence.',
    addReviewDecision: 'Add review decision',
    reviewHelp:
      'Automated findings and human decisions are separate records. A waiver records an accepted exception; it does not remove the original finding.',
    noReview: 'No review decisions recorded.',
    reviewer: 'Reviewer',
    reviewTarget: 'Review target',
    project: 'Project',
    accepted: 'Accepted',
    needsChange: 'Needs change',
    ruleWaivers: 'Rule waivers',
    noWaivers: 'No rule waivers recorded.',
    immutableSnapshots: 'Immutable snapshots',
    exportSaved: 'Export a saved document state.',
    noRevisions:
      'Save a revision from the top bar after you complete a review pass.',
    downloadMarkdown: 'Download Markdown',
    notRecorded: 'Not recorded',
    newStakeholderNeed: 'New stakeholder need',
    newVerificationRecord: 'New verification record',
    saved: 'Saved',
    sourceNeed: 'Source',
    error: 'error',
    warning: 'warning',
    advisory: 'advisory',
    missingVerification: 'Verification method is missing.',
    missingAcceptance: 'Requirement has no acceptance criteria.',
    missingSource: 'Requirement has no source.',
    danglingLink: 'A linked record does not exist.',
    cycleDetected: 'A requirement relationship cycle was detected.',
    missingContent: 'Requirement title and statement are required.',
    internalIdIssue: 'Requirement internal ID is missing or duplicated.',
    projectTitleRequired: 'Project title is required.',
    suggestion: 'Suggested correction',
    location: 'Location',
    rule: 'Rule',
    version: 'Version',
    english: 'English',
    portuguese: 'Português (Brasil)',
    projectManagement: 'Project management',
    manageProjects: 'Manage your SRS projects before opening a workspace.',
    newProject: 'New project',
    createExampleProject: 'Create example project',
    activeProjects: 'Active projects',
    archivedProjects: 'Archived projects',
    openProject: 'Open project',
    projectArchived: 'Archived',
    projectActive: 'Active',
    noProjects:
      'No active projects. Create a project or load the example project.',
    projectRequirements: 'requirements',
    projectRevisions: 'revisions',
    backToProjects: 'Back to projects',
  },
  'pt-BR': {
    language: 'Idioma',
    workspace: 'espaço de autoria de SRS',
    document: 'Documento',
    overview: 'Visão geral',
    requirements: 'Requisitos',
    traceability: 'Rastreabilidade',
    reviews: 'Revisões',
    revisions: 'Versões',
    exportMarkdown: 'Exportar Markdown',
    saveRevision: 'Salvar versão',
    exampleProject: 'Carregar projeto de exemplo',
    exampleLoaded: 'Projeto de exemplo carregado.',
    changesSaved: 'As alterações são salvas neste navegador.',
    findings: 'achados',
    noFindings: 'Nenhum achado',
    projectContext: 'Contexto do projeto',
    projectFrame: 'Comece com um contexto claro para o projeto.',
    localDraft: 'Rascunho local',
    projectTitle: 'Título do projeto',
    scope: 'Escopo',
    stakeholders: 'Partes interessadas',
    glossary: 'Glossário',
    onePerLine: 'Um item por linha',
    traceabilityInputs: 'Entradas de rastreabilidade',
    stakeholderNeeds: 'Necessidades das partes interessadas',
    addNeed: 'Adicionar necessidade',
    needHelp: 'Adicione as necessidades que os requisitos devem atender.',
    documentProfile: 'Perfil do documento',
    orderedSections: 'Seções ordenadas',
    sectionPurpose: 'Objetivo ou conteúdo da seção',
    addSection: 'Adicionar seção',
    projectLifecycle: 'Ciclo de vida do projeto',
    archivedProject: 'Projeto arquivado',
    activeProject: 'Projeto ativo',
    archivedHelp:
      'Projetos arquivados continuam disponíveis para exportação e revisão.',
    restoreProject: 'Restaurar projeto',
    archiveProject: 'Arquivar projeto',
    requirementRegister: 'Registro de requisitos',
    verifiableRequirements: 'Escreva requisitos que possam ser verificados.',
    addRequirement: 'Adicionar requisito',
    noRequirements: 'Ainda não há requisitos.',
    firstRequirement:
      'Adicione seu primeiro requisito para iniciar a autoria rastreável.',
    requirementDetails: 'Detalhes do requisito',
    title: 'Título',
    statement: 'Declaração',
    oneClearObligation: 'Use uma obrigação clara e testável.',
    type: 'Tipo',
    functional: 'Funcional',
    quality: 'Qualidade',
    constraint: 'Restrição',
    priority: 'Prioridade',
    must: 'Obrigatório',
    should: 'Recomendado',
    could: 'Opcional',
    status: 'Status',
    draft: 'Rascunho',
    review: 'Em revisão',
    approved: 'Aprovado',
    rejected: 'Rejeitado',
    verification: 'Verificação',
    selectMethod: 'Selecione o método',
    test: 'Teste',
    inspection: 'Inspeção',
    analysis: 'Análise',
    demonstration: 'Demonstração',
    source: 'Fonte',
    sourcePlaceholder: 'Parte interessada, contrato, decisão ou referência',
    acceptanceCriteria: 'Critérios de aceitação',
    rationale: 'Justificativa',
    relatedRequirements: 'Requisitos relacionados',
    verificationRecords: 'Registros de verificação',
    selectionHelp:
      'Use Ctrl ou Command mais clique para selecionar vários itens.',
    qualityCoverage: 'Qualidade e cobertura',
    reviewEvidence: 'Revise as evidências do documento.',
    automatedFindings: 'Achados de validação',
    automatedHelp:
      'As verificações automatizadas apoiam a revisão. Elas não provam conformidade com normas.',
    allChecksPass: 'Todas as verificações determinísticas atuais passaram.',
    recordWaiver: 'Registrar dispensa',
    waived: 'Dispensado',
    addRecord: 'Adicionar registro',
    keepEvidence:
      'Mantenha as evidências separadas da declaração do requisito.',
    noRecords: 'Ainda não há registros de verificação.',
    traceabilityMatrix: 'Matriz de rastreabilidade',
    requirement: 'Requisito',
    needs: 'Necessidades',
    coverage: 'Cobertura',
    covered: 'Coberto',
    incomplete: 'Incompleto',
    humanReview: 'Revisão humana',
    recordDecisions: 'Registre decisões e suas evidências.',
    addReviewDecision: 'Adicionar decisão de revisão',
    reviewHelp:
      'Achados automatizados e decisões humanas são registros separados. Uma dispensa registra uma exceção aceita; ela não remove o achado original.',
    noReview: 'Nenhuma decisão de revisão registrada.',
    reviewer: 'Revisor',
    reviewTarget: 'Alvo da revisão',
    project: 'Projeto',
    accepted: 'Aceito',
    needsChange: 'Precisa de alteração',
    ruleWaivers: 'Dispensas de regras',
    noWaivers: 'Nenhuma dispensa registrada.',
    immutableSnapshots: 'Versões imutáveis',
    exportSaved: 'Exporte um estado salvo do documento.',
    noRevisions:
      'Salve uma versão na barra superior após concluir uma revisão.',
    downloadMarkdown: 'Baixar Markdown',
    notRecorded: 'Não registrado',
    newStakeholderNeed: 'Nova necessidade',
    newVerificationRecord: 'Novo registro de verificação',
    saved: 'Salvo',
    sourceNeed: 'Fonte',
    error: 'erro',
    warning: 'aviso',
    advisory: 'informativo',
    missingVerification: 'O método de verificação está ausente.',
    missingAcceptance: 'O requisito não tem critérios de aceitação.',
    missingSource: 'O requisito não tem fonte.',
    danglingLink: 'Um registro vinculado não existe.',
    cycleDetected: 'Foi detectado um ciclo nas relações entre requisitos.',
    missingContent: 'O título e a declaração do requisito são obrigatórios.',
    internalIdIssue: 'O ID interno do requisito está ausente ou duplicado.',
    projectTitleRequired: 'O título do projeto é obrigatório.',
    suggestion: 'Correção sugerida',
    location: 'Localização',
    rule: 'Regra',
    version: 'Versão',
    english: 'English',
    portuguese: 'Português (Brasil)',
    projectManagement: 'Gerenciamento de projetos',
    manageProjects:
      'Gerencie seus projetos de SRS antes de abrir um espaço de trabalho.',
    newProject: 'Novo projeto',
    createExampleProject: 'Criar projeto de exemplo',
    activeProjects: 'Projetos ativos',
    archivedProjects: 'Projetos arquivados',
    openProject: 'Abrir projeto',
    projectArchived: 'Arquivado',
    projectActive: 'Ativo',
    noProjects:
      'Nenhum projeto ativo. Crie um projeto ou carregue o projeto de exemplo.',
    projectRequirements: 'requisitos',
    projectRevisions: 'versões',
    backToProjects: 'Voltar aos projetos',
  },
} as const;
type TranslationKey = keyof typeof translations.en;
type Translation = (key: TranslationKey) => string;
const LanguageContext = createContext<
  | {
      language: Language;
      setLanguage: (language: Language) => void;
      t: Translation;
    }
  | undefined
>(undefined);
function useTranslation() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('Language context is unavailable.');
  return context;
}

function App() {
  const { language, setLanguage, t } = useTranslation();
  const [projects, setProjects] = useState<readonly Project[]>(loadProjects);
  const [isProjectOpen, setIsProjectOpen] = useState(false);
  const [project, setProject] = useState<Project>(
    () => projects[0] ?? createLocalProject(),
  );
  const [view, setView] = useState<
    'overview' | 'requirements' | 'traceability' | 'reviews' | 'revisions'
  >('overview');
  const [selectedId, setSelectedId] = useState<string>();
  const [message, setMessage] = useState(t('changesSaved'));
  const findings = useMemo(() => validateProject(project), [project]);
  const selected =
    project.requirements.find(({ id }) => id === selectedId) ??
    project.requirements[0];
  useEffect(() => {
    if (!isProjectOpen) return;
    setProjects((current) => {
      const nextProjects = upsertProject(current, project);
      saveProjects(nextProjects);
      return nextProjects;
    });
  }, [isProjectOpen, project]);
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);
  const updateProject = (changes: Partial<Project>) =>
    setProject((current) => ({ ...current, ...changes }));
  const updateRequirement = (changes: Partial<Requirement>) => {
    if (!selected) return;
    setProject((current) =>
      updateRequirementInProject(current, selected.id, changes),
    );
  };
  const addRequirement = () => {
    const requirement = createRequirement(project);
    setProject((current) => ({
      ...current,
      requirements: [...current.requirements, requirement],
    }));
    setSelectedId(requirement.id);
    setView('requirements');
  };
  const addNeed = () => {
    setProject((current) =>
      addStakeholderNeed(current, t('newStakeholderNeed')),
    );
  };
  const addVerificationRecord = () => {
    setProject((current) =>
      addVerificationRecordToProject(current, t('newVerificationRecord')),
    );
  };
  const addReviewDecision = () => {
    setProject((current) => addReviewDecisionToProject(current));
  };
  const addWaiver = (ruleId: string, location: string) => {
    if (
      project.waivers.some(
        (item) => item.ruleId === ruleId && item.location === location,
      )
    )
      return;
    setProject((current) =>
      addRuleWaiver(current, ruleId, location, 'Accepted by human review.'),
    );
    setMessage(`${t('waived')}: ${ruleId} · ${location}.`);
  };
  const download = (content: string, filename: string, type: string) => {
    const url = URL.createObjectURL(new Blob([content], { type }));
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  };
  const saveRevision = () => {
    const revision = createRevision(
      project,
      `Revision ${project.revisions.length + 1}`,
    );
    updateProject({ revisions: [...project.revisions, revision] });
    setMessage(`${t('saved')} ${revision.label}.`);
    setView('revisions');
  };
  const loadExample = () => {
    setProject(createExampleProject());
    setSelectedId(undefined);
    setMessage(t('exampleLoaded'));
    setView('overview');
  };
  const openProject = (nextProject: Project) => {
    setProject(nextProject);
    setSelectedId(undefined);
    setIsProjectOpen(true);
    setView('overview');
  };
  const createProject = () => openProject(createLocalProject());
  const createExampleProjectFromManagement = () =>
    openProject(createExampleProject());
  const archiveProject = (target: Project) => {
    const nextProjects = projects.map((item) =>
      item.id === target.id ? { ...item, archived: !item.archived } : item,
    );
    setProjects(nextProjects);
    saveProjects(nextProjects);
    if (target.id === project.id) setIsProjectOpen(false);
  };
  const managementCopy: ProjectManagementCopy = {
    eyebrow: t('projectManagement'),
    title: t('projectManagement'),
    description: t('manageProjects'),
    newProject: t('newProject'),
    exampleProject: t('createExampleProject'),
    activeProjects: t('activeProjects'),
    archivedProjects: t('archivedProjects'),
    openProject: t('openProject'),
    restoreProject: t('restoreProject'),
    archiveProject: t('archiveProject'),
    noProjects: t('noProjects'),
    requirements: t('projectRequirements'),
    revisions: t('projectRevisions'),
    archived: t('projectArchived'),
    active: t('projectActive'),
    language: t('language'),
    english: t('english'),
    portuguese: t('portuguese'),
  };
  if (!isProjectOpen) {
    return (
      <ProjectManagementScreen
        projects={projects}
        copy={managementCopy}
        language={language}
        onLanguageChange={setLanguage}
        onCreate={createProject}
        onCreateExample={createExampleProjectFromManagement}
        onOpen={openProject}
        onArchive={archiveProject}
      />
    );
  }
  return (
    <div className="app-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">{t('workspace')}</p>
          <h1>{project.title || 'Untitled SRS project'}</h1>
        </div>
        <div className="top-actions">
          <button className="secondary" onClick={() => setIsProjectOpen(false)}>
            {t('backToProjects')}
          </button>
          <label className="language-control">
            {t('language')}
            <select
              value={language}
              onChange={(event) => setLanguage(event.target.value as Language)}
              aria-label={t('language')}
            >
              <option value="en">{t('english')}</option>
              <option value="pt-BR">{t('portuguese')}</option>
            </select>
          </label>
          <button className="secondary" onClick={loadExample}>
            {t('exampleProject')}
          </button>
          <button
            className="secondary"
            onClick={() =>
              download(
                serializeMarkdown(project),
                'srs-specification.md',
                'text/markdown',
              )
            }
          >
            {t('exportMarkdown')}
          </button>
          <button onClick={saveRevision}>{t('saveRevision')}</button>
        </div>
      </header>
      <div className="layout">
        <aside className="sidebar" aria-label={t('document')}>
          <p className="sidebar-title">{t('document')}</p>
          {(
            [
              'overview',
              'requirements',
              'traceability',
              'reviews',
              'revisions',
            ] as const
          ).map((item) => (
            <button
              key={item}
              className={view === item ? 'nav-item active' : 'nav-item'}
              onClick={() => setView(item)}
            >
              {t(item)}
              {item === 'requirements' && (
                <span>{project.requirements.length}</span>
              )}
              {item === 'traceability' && <span>{findings.length}</span>}
              {item === 'reviews' && (
                <span>{project.reviewDecisions.length}</span>
              )}
            </button>
          ))}
          <div className="sidebar-footer">
            <strong>
              {findings.length
                ? `${findings.length} ${t('findings')}`
                : t('noFindings')}
            </strong>
            <small>{message}</small>
          </div>
        </aside>
        <main className="content">
          {view === 'overview' && (
            <Overview
              project={project}
              updateProject={updateProject}
              addNeed={addNeed}
            />
          )}
          {view === 'requirements' && (
            <Requirements
              project={project}
              selected={selected}
              select={setSelectedId}
              add={addRequirement}
              update={updateRequirement}
            />
          )}
          {view === 'traceability' && (
            <Traceability
              project={project}
              findings={findings}
              updateProject={updateProject}
              addVerificationRecord={addVerificationRecord}
              addWaiver={addWaiver}
            />
          )}
          {view === 'reviews' && (
            <Reviews
              project={project}
              updateProject={updateProject}
              addReviewDecision={addReviewDecision}
            />
          )}
          {view === 'revisions' && (
            <Revisions project={project} download={download} />
          )}
        </main>
      </div>
    </div>
  );
}

function Overview({
  project,
  updateProject,
  addNeed,
}: {
  project: Project;
  updateProject: (changes: Partial<Project>) => void;
  addNeed: () => void;
}) {
  const { t } = useTranslation();
  return (
    <>
      <div className="page-heading">
        <div>
          <p className="eyebrow">{t('projectContext')}</p>
          <h2>{t('projectFrame')}</h2>
        </div>
        <span className="status-pill">{t('localDraft')}</span>
      </div>
      <section className="panel form-grid">
        <label>
          {t('projectTitle')}
          <input
            value={project.title}
            onChange={(event) => updateProject({ title: event.target.value })}
          />
        </label>
        <label>
          {t('scope')}
          <textarea
            rows={4}
            value={project.scope}
            onChange={(event) => updateProject({ scope: event.target.value })}
            placeholder="State what this specification covers and excludes."
          />
        </label>
        <label>
          {t('stakeholders')}
          <textarea
            rows={4}
            value={project.stakeholders.join('\n')}
            onChange={(event) =>
              updateProject({
                stakeholders: event.target.value
                  .split('\n')
                  .map((item) => item.trim())
                  .filter(Boolean),
              })
            }
            placeholder={t('onePerLine')}
          />
        </label>
        <label>
          {t('glossary')}
          <textarea
            rows={4}
            value={project.glossary.join('\n')}
            onChange={(event) =>
              updateProject({
                glossary: event.target.value
                  .split('\n')
                  .map((item) => item.trim())
                  .filter(Boolean),
              })
            }
            placeholder={t('onePerLine')}
          />
        </label>
      </section>
      <section className="panel">
        <div className="section-heading">
          <div>
            <p className="eyebrow">{t('traceabilityInputs')}</p>
            <h3>{t('stakeholderNeeds')}</h3>
          </div>
          <button className="secondary" onClick={addNeed}>
            {t('addNeed')}
          </button>
        </div>
        {project.needs.length === 0 ? (
          <p className="muted">{t('needHelp')}</p>
        ) : (
          project.needs.map((need, index) => (
            <div className="inline-row" key={need.id}>
              <strong>{need.id}</strong>
              <input
                aria-label={`Need ${index + 1} statement`}
                value={need.statement}
                onChange={(event) =>
                  updateProject({
                    needs: project.needs.map((item) =>
                      item.id === need.id
                        ? { ...item, statement: event.target.value }
                        : item,
                    ),
                  })
                }
              />
              <input
                aria-label={`Need ${index + 1} source`}
                value={need.source}
                placeholder={t('source')}
                onChange={(event) =>
                  updateProject({
                    needs: project.needs.map((item) =>
                      item.id === need.id
                        ? { ...item, source: event.target.value }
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
        <div className="section-heading">
          <div>
            <p className="eyebrow">{t('documentProfile')}</p>
            <h3>{t('orderedSections')}</h3>
          </div>
        </div>
        <div className="section-list">
          {[...project.sections]
            .sort((a, b) => a.order - b.order)
            .map((section, index) => (
              <div className="section-editor" key={section.id}>
                <strong>{index + 1}</strong>
                <input
                  aria-label={`Section ${index + 1} title`}
                  value={section.title}
                  onChange={(event) =>
                    updateProject({
                      sections: project.sections.map((item) =>
                        item.id === section.id
                          ? { ...item, title: event.target.value }
                          : item,
                      ),
                    })
                  }
                />
                <textarea
                  aria-label={`Section ${index + 1} description`}
                  rows={2}
                  value={section.description}
                  placeholder={t('sectionPurpose')}
                  onChange={(event) =>
                    updateProject({
                      sections: project.sections.map((item) =>
                        item.id === section.id
                          ? { ...item, description: event.target.value }
                          : item,
                      ),
                    })
                  }
                />
              </div>
            ))}
        </div>
        <button
          className="secondary"
          onClick={() =>
            updateProject({
              sections: [
                ...project.sections,
                {
                  id: `section-${project.sections.length + 1}`,
                  title: 'New section',
                  description: '',
                  order: project.sections.length + 1,
                },
              ],
            })
          }
        >
          {t('addSection')}
        </button>
      </section>
      <section className="panel archive-panel">
        <div>
          <p className="eyebrow">{t('projectLifecycle')}</p>
          <h3>
            {project.archived ? t('archivedProject') : t('activeProject')}
          </h3>
          <p className="muted">{t('archivedHelp')}</p>
        </div>
        <button
          className="secondary"
          onClick={() => updateProject({ archived: !project.archived })}
        >
          {project.archived ? t('restoreProject') : t('archiveProject')}
        </button>
      </section>
    </>
  );
}

function Requirements({
  project,
  selected,
  select,
  add,
  update,
}: {
  project: Project;
  selected?: Requirement;
  select: (id: string) => void;
  add: () => void;
  update: (changes: Partial<Requirement>) => void;
}) {
  const { t } = useTranslation();
  return (
    <>
      <div className="page-heading">
        <div>
          <p className="eyebrow">{t('requirementRegister')}</p>
          <h2>{t('verifiableRequirements')}</h2>
        </div>
        <button onClick={add}>{t('addRequirement')}</button>
      </div>
      <div className="requirements-layout">
        <section className="requirement-list" aria-label={t('requirements')}>
          {project.requirements.length === 0 ? (
            <p className="muted">{t('noRequirements')}</p>
          ) : (
            project.requirements.map((item) => (
              <button
                className={
                  selected?.id === item.id
                    ? 'requirement-row selected'
                    : 'requirement-row'
                }
                key={item.id}
                onClick={() => select(item.id)}
              >
                <strong>{item.id}</strong>
                <span>{item.title || 'Untitled requirement'}</span>
                <small>{item.status}</small>
              </button>
            ))
          )}
        </section>
        {selected ? (
          <RequirementForm
            requirement={selected}
            project={project}
            update={update}
          />
        ) : (
          <section className="panel empty-state">
            <h3>Select a requirement</h3>
            <p>{t('firstRequirement')}</p>
          </section>
        )}
      </div>
    </>
  );
}

function RequirementForm({
  requirement,
  project,
  update,
}: {
  requirement: Requirement;
  project: Project;
  update: (changes: Partial<Requirement>) => void;
}) {
  const { t } = useTranslation();
  return (
    <section className="panel requirement-form">
      <div className="form-heading">
        <div>
          <p className="eyebrow">{requirement.id}</p>
          <h3>{t('requirementDetails')}</h3>
        </div>
        <span className="status-pill">{requirement.status}</span>
      </div>
      <label>
        {t('title')}
        <input
          value={requirement.title}
          onChange={(event) => update({ title: event.target.value })}
        />
      </label>
      <label>
        {t('statement')}
        <textarea
          rows={5}
          value={requirement.statement}
          onChange={(event) => update({ statement: event.target.value })}
          placeholder={t('oneClearObligation')}
        />
      </label>
      <div className="two-col">
        <label>
          {t('type')}
          <select
            value={requirement.type}
            onChange={(event) =>
              update({ type: event.target.value as RequirementType })
            }
          >
            <option value="functional">{t('functional')}</option>
            <option value="quality">{t('quality')}</option>
            <option value="constraint">{t('constraint')}</option>
          </select>
        </label>
        <label>
          {t('priority')}
          <select
            value={requirement.priority}
            onChange={(event) =>
              update({
                priority: event.target.value as Requirement['priority'],
              })
            }
          >
            <option value="must">{t('must')}</option>
            <option value="should">{t('should')}</option>
            <option value="could">{t('could')}</option>
          </select>
        </label>
        <label>
          {t('status')}
          <select
            value={requirement.status}
            onChange={(event) =>
              update({ status: event.target.value as RequirementStatus })
            }
          >
            <option value="draft">{t('draft')}</option>
            <option value="review">{t('review')}</option>
            <option value="approved">{t('approved')}</option>
            <option value="rejected">{t('rejected')}</option>
          </select>
        </label>
        <label>
          {t('verification')}
          <select
            value={requirement.verificationMethod ?? ''}
            onChange={(event) =>
              update({
                verificationMethod: (event.target.value || undefined) as
                  VerificationMethod | undefined,
              })
            }
          >
            <option value="">{t('selectMethod')}</option>
            <option value="test">{t('test')}</option>
            <option value="inspection">{t('inspection')}</option>
            <option value="analysis">{t('analysis')}</option>
            <option value="demonstration">{t('demonstration')}</option>
          </select>
        </label>
      </div>
      <label>
        {t('source')}
        <input
          value={requirement.source}
          onChange={(event) => update({ source: event.target.value })}
          placeholder={t('sourcePlaceholder')}
        />
      </label>
      <label>
        {t('acceptanceCriteria')}
        <textarea
          rows={3}
          value={requirement.acceptanceCriteria}
          onChange={(event) =>
            update({ acceptanceCriteria: event.target.value })
          }
        />
      </label>
      <label>
        {t('rationale')}
        <textarea
          rows={2}
          value={requirement.rationale}
          onChange={(event) => update({ rationale: event.target.value })}
        />
      </label>
      <label>
        {t('stakeholderNeeds')}
        <select
          multiple
          value={requirement.needIds}
          onChange={(event) =>
            update({
              needIds: [...event.target.selectedOptions].map(
                (option) => option.value,
              ),
            })
          }
        >
          {project.needs.map((need) => (
            <option key={need.id} value={need.id}>
              {need.id} — {need.statement}
            </option>
          ))}
        </select>
      </label>
      <p className="help-text">{t('selectionHelp')}</p>
      <label>
        {t('relatedRequirements')}
        <select
          multiple
          value={requirement.relatedRequirementIds}
          onChange={(event) =>
            update({
              relatedRequirementIds: [...event.target.selectedOptions].map(
                (option) => option.value,
              ),
            })
          }
        >
          {project.requirements
            .filter((item) => item.id !== requirement.id)
            .map((item) => (
              <option key={item.id} value={item.id}>
                {item.id} — {item.title || 'Untitled requirement'}
              </option>
            ))}
        </select>
      </label>
      <label>
        {t('verificationRecords')}
        <select
          multiple
          value={requirement.verificationRecordIds}
          onChange={(event) =>
            update({
              verificationRecordIds: [...event.target.selectedOptions].map(
                (option) => option.value,
              ),
            })
          }
        >
          {project.verificationRecords.map((record) => (
            <option key={record.id} value={record.id}>
              {record.id} — {record.title}
            </option>
          ))}
        </select>
      </label>
    </section>
  );
}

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

function Traceability({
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

function Reviews({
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
      <div className="page-heading">
        <div>
          <p className="eyebrow">{t('humanReview')}</p>
          <h2>{t('recordDecisions')}</h2>
        </div>
        <button onClick={addReviewDecision}>{t('addReviewDecision')}</button>
      </div>
      <section className="panel">
        <p className="muted">{t('reviewHelp')}</p>
        {project.reviewDecisions.length === 0 ? (
          <p className="muted">{t('noReview')}</p>
        ) : (
          project.reviewDecisions.map((review, index) => (
            <div className="review-row" key={review.id}>
              <strong>{review.id}</strong>
              <input
                aria-label={`Reviewer ${index + 1}`}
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
                aria-label={`Decision ${index + 1}`}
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
                <option value="rejected">Rejected</option>
                <option value="needs-change">{t('needsChange')}</option>
              </select>
              <textarea
                aria-label={`Rationale ${index + 1}`}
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
                aria-label={`Waiver ${index + 1} rationale`}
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

function Revisions({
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

function Root() {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('srs-authoring-language');
    return saved === 'pt-BR' ? 'pt-BR' : 'en';
  });
  const t: Translation = (key) => translations[language][key];
  useEffect(() => {
    localStorage.setItem('srs-authoring-language', language);
  }, [language]);
  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      <App />
    </LanguageContext.Provider>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Root />
  </StrictMode>,
);
