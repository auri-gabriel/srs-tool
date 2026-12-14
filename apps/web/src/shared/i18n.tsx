import {
  createContext,
  useContext,
  useEffect,
  useState,
  type PropsWithChildren,
} from 'react';

export type Language = 'en' | 'pt-BR';
export const translations = {
  en: {
    language: 'Language',
    workspace: 'SRS Tool',
    document: 'Document',
    overview: 'Overview',
    requirements: 'Requirements',
    traceability: 'Traceability',
    reviews: 'Reviews',
    revisions: 'Revisions',
    exportMarkdown: 'Export Markdown',
    exportReviewTitle: 'Review before export',
    exportReviewHelp:
      'Review these findings before downloading. You can return to the document or download the current snapshot anyway.',
    exportFindings: 'findings',
    noExportFindings:
      'No validation findings. The snapshot is ready to download.',
    cancelExport: 'Return to document',
    downloadAnyway: 'Download snapshot',
    saveRevision: 'Save revision',
    changesSaved: 'Changes are saved in this browser.',
    findings: 'findings',
    noFindings: 'No findings',
    quickFix: 'Open field',
    projectContext: 'Project context',
    projectFrame: 'Start with a clear project frame.',
    localDraft: 'Local draft',
    projectTitle: 'Project title',
    scope: 'Scope',
    scopePlaceholder: 'State what this specification covers and excludes.',
    stakeholders: 'Stakeholders',
    stakeholder: 'Stakeholder',
    stakeholderPlaceholder: 'Enter a stakeholder or stakeholder group',
    addStakeholder: 'Add stakeholder',
    removeStakeholder: 'Remove',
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
    newSection: 'New section',
    editEntry: 'Edit entry',
    backToList: 'Back to list',
    deleteEntry: 'Delete entry',
    confirmDeleteEntry:
      'Delete this entry permanently? This action cannot be undone.',
    untitledProject: 'Untitled SRS project',
    noValue: 'Not recorded',
    untitledRequirement: 'Untitled requirement',
    needStatementField: 'Stakeholder need statement',
    needSourceField: 'Stakeholder need source',
    sectionTitleField: 'Section title',
    sectionDescriptionField: 'Section description',
    reviewerField: 'Reviewer',
    decisionField: 'Decision',
    rationaleField: 'Rationale',
    verificationTitleField: 'Verification title',
    verificationMethodField: 'Verification method',
    verificationStatusField: 'Verification status',
    verificationEvidenceField: 'Evidence or result',
    verificationRequirements: 'Requirements for this verification',
    helpVerificationRequirements:
      'What to enter: The requirements that this verification record provides evidence for.\n\nTip: Select every requirement covered by the same evidence. Use Ctrl or Command plus click to select multiple requirements.\n\nExample: Select FR-001 when this record verifies project creation.',
    waiverRationaleField: 'Waiver rationale',
    closeHelp: 'Close',
    helpProjectTitle:
      'What to enter: The name of the product or system described by this document.\n\nTip: Use the name that stakeholders already recognize. Keep it stable across revisions.\n\nExample: Customer support portal',
    helpScope:
      'What to enter: The system capabilities, users, and boundaries covered by this specification. State what is out of scope.\n\nTip: Write short sentences. Do not describe implementation details unless they limit the solution.\n\nExample: The portal manages customer tickets. It does not provide phone support.',
    helpStakeholders:
      'What to enter: The people or groups who use, review, approve, maintain, or are affected by the system. Add one stakeholder per row.\n\nTip: Include both direct users and decision-makers.\n\nExample: Support agent',
    helpGlossary:
      'What to enter: Terms, abbreviations, or domain words that readers must understand. Enter one definition per line.\n\nTip: Define each term in the context of this project. Do not copy unclear jargon.\n\nExample: SLA — Service level agreement for support response time',
    helpNeedStatement:
      'What to enter: A user or business need that the project must satisfy. Describe the desired outcome, not a solution.\n\nTip: Start with “A user needs” or “The business needs”. Keep one need per entry.\n\nExample: A support agent needs one place to track the customer conversation.',
    helpNeedSource:
      'What to enter: The person, activity, decision, or document that provided the need.\n\nTip: Use a source that another reviewer can locate.\n\nExample: Support workshop, 2025-02-14',
    helpSectionTitle:
      'What to enter: A short name that tells readers what the document section contains.\n\nTip: Use a consistent noun phrase. Avoid vague names such as “Details”.\n\nExample: System context and stakeholders',
    helpSectionDescription:
      'What to enter: The information that belongs in this document section.\n\nTip: Describe the reader outcome. This helps authors keep content in the correct section.\n\nExample: Describe the system boundary, external actors, and operating environment.',
    helpReviewer:
      'What to enter: The person who made or recorded the review decision.\n\nTip: Use a name or team identity that can be traced to review evidence.\n\nExample: Ana Silva — Requirements engineering',
    helpReviewTarget:
      'What to enter: The requirement that this review decision covers.\n\nTip: Select one requirement per decision. Create another decision when the scope is different.\n\nExample: FR-011',
    helpDecision:
      'What to enter: The result of the review.\n\nTip: Accept only when the requirement has enough evidence. Use Needs change when the author must update it.\n\nExample: Needs change',
    helpReviewRationale:
      'What to enter: The evidence and reasoning that support the decision.\n\nTip: State the observed condition and the next action. Avoid “looks good” without evidence.\n\nExample: The statement is testable, but the acceptance criteria do not define the error case.',
    helpWaiver:
      'What to enter: Why the team accepts a known validation exception and who accepted it.\n\nTip: Include a risk or follow-up action. A waiver does not remove the underlying issue.\n\nExample: Accepted for this revision because the source is in the approved decision log. Add the link before release.',
    helpVerificationTitle:
      'What to enter: A short name for the verification activity or evidence record.\n\nTip: Name the result that the reviewer will find, not only the test tool.\n\nExample: Ticket creation acceptance test',
    helpVerificationMethod:
      'What to enter: The method that will provide evidence for the requirement.\n\nTip: Use Test for executable behavior, Inspection for document or interface checks, Analysis for calculated results, and Demonstration for observed operation.\n\nExample: Inspection',
    helpVerificationStatus:
      'What to enter: The current state of the verification record.\n\nTip: Use Planned before evidence exists. Use Blocked when a known dependency prevents execution.\n\nExample: Passed',
    helpVerificationEvidence:
      'What to enter: The result, artifact, or reference that supports the verification status.\n\nTip: Name the evidence that a reviewer can inspect. Use a short reference when the full artifact is stored elsewhere.\n\nExample: Test run 2026-12-13; all project lifecycle scenarios passed.',
    helpLanguage:
      'What to enter: The language for the application interface.\n\nTip: This changes labels and guidance in this browser. It does not translate project content.\n\nExample: English',
    projectLifecycle: 'Project lifecycle',
    archivedProject: 'Archived project',
    activeProject: 'Active project',
    archivedHelp: 'Archived projects remain available for export and review.',
    restoreProject: 'Restore project',
    archiveProject: 'Archive project',
    exportProject: 'Export file',
    importProject: 'Import project file',
    projectFileHelp:
      'Use a JSON project file to move a complete project between browsers.',
    projectImported: 'Project imported',
    importFailed: 'Import failed',
    requirementRegister: 'Requirement register',
    verifiableRequirements: 'Write requirements that can be verified.',
    addRequirement: 'Add requirement',
    noRequirements: 'No requirements yet.',
    firstRequirement:
      'Add your first requirement to begin traceable authoring.',
    requirementDetails: 'Requirement details',
    title: 'Title',
    helpRequirementTitle:
      'What to enter: A short name that identifies the capability or condition.\n\nTip: Use a noun phrase. Avoid starting with “Requirement for”.\n\nExample: Manage SRS projects',
    statement: 'Statement',
    helpStatement:
      'What to enter: One obligation that the system must satisfy.\n\nTip: Use “shall” for mandatory behavior and include one actor and one action. Avoid “and” when it joins separate behaviors.\n\nExample: The system shall allow a reviewer to approve a requirement.',
    oneClearObligation: 'Use one clear, testable obligation.',
    type: 'Type',
    helpType:
      'What to enter: The category that best describes the requirement.\n\nTip: Use Functional for behavior, Quality for a measurable characteristic, and Constraint for an imposed rule or technology condition.\n\nExample: “The system shall respond within 2 seconds” is Quality.',
    functional: 'Functional',
    quality: 'Quality',
    constraint: 'Constraint',
    priority: 'Priority',
    helpPriority:
      'What to enter: The delivery priority agreed by the project team.\n\nTip: Use Must only when the release cannot be accepted without it. Use Should or Could for lower-impact work.\n\nExample: Account recovery is Must when users cannot access the product without it.',
    must: 'Must',
    should: 'Should',
    could: 'Could',
    status: 'Status',
    helpStatus:
      'What to enter: The current lifecycle state of the requirement.\n\nTip: Keep Draft while content is incomplete. Move to Review only when the statement, source, acceptance criteria, and verification method are ready.\n\nExample: Review',
    draft: 'Draft',
    review: 'Review',
    approved: 'Approved',
    rejected: 'Rejected',
    verification: 'Verification',
    helpVerification:
      'What to enter: The method that will produce objective evidence.\n\nTip: Choose Test for executable behavior, Inspection for documents or interfaces, Analysis for calculations, and Demonstration for observed operation.\n\nExample: Test',
    selectMethod: 'Select method',
    test: 'Test',
    inspection: 'Inspection',
    analysis: 'Analysis',
    demonstration: 'Demonstration',
    planned: 'Planned',
    passed: 'Passed',
    failed: 'Failed',
    blocked: 'Blocked',
    missing: 'Missing',
    source: 'Source',
    helpSource:
      'What to enter: The decision, stakeholder, contract, observation, or document that supports this requirement.\n\nTip: Name a source that another person can find. Do not use only “meeting” or “email”.\n\nExample: Product decision DEC-014, section 3',
    sourcePlaceholder: 'Stakeholder, contract, decision, or reference',
    acceptanceCriteria: 'Acceptance criteria',
    helpAcceptanceCriteria:
      'What to enter: Observable conditions that prove the requirement is satisfied.\n\nTip: Write conditions that a reviewer can check without guessing. Include normal and important failure cases.\n\nExample: Given a valid project file, the system opens it and shows its title within 2 seconds.',
    rationale: 'Rationale',
    helpRationale:
      'What to enter: The reason this requirement exists and the problem it addresses.\n\nTip: Link the reason to a stakeholder need, risk, decision, or business outcome.\n\nExample: A single project register reduces duplicate and conflicting requirements.',
    relatedRequirements: 'Related requirements',
    helpRelatedRequirements:
      'What to enter: Requirements that depend on, constrain, or support this requirement.\n\nTip: Add only meaningful relationships. Check both directions before creating a link.\n\nExample: A traceability report requirement may depend on the requirement register.',
    verificationRecords: 'Verification records',
    helpVerificationRecords:
      'What to enter: Verification records that contain evidence for this requirement.\n\nTip: Link a record that names the activity and its result. Do not link a planned record as proof of completion.\n\nExample: VER-003 — Project import acceptance test',
    helpStakeholderNeeds:
      'What to enter: Stakeholder needs that this requirement helps satisfy.\n\nTip: Select every direct need, but do not create links only because two items use similar words.\n\nExample: A project export requirement supports the need for recoverable document history.',
    selectionHelp:
      'Tip: Select multiple items with the checkboxes. Add only relationships that are directly supported by the document.',
    addItem: 'Add',
    addSelected: 'Add selected',
    removeItem: 'Remove',
    noAvailableItems: 'All available items are already selected.',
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
    reviewDecisions: 'Review decisions',
    waiverHelp: 'Record the reason for each accepted validation exception.',
    noWaivers: 'No rule waivers recorded.',
    immutableSnapshots: 'Immutable snapshots',
    exportSaved: 'Export a saved document state.',
    noRevisions:
      'Save a revision from this page after you complete a review pass.',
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
    suggestionContent: 'Complete the title and statement fields.',
    suggestionSource:
      'Record the supporting stakeholder, contract, or decision.',
    suggestionAcceptance: 'Describe observable conditions for acceptance.',
    suggestionVerification:
      'Select test, inspection, analysis, or demonstration.',
    suggestionDangling: 'Remove the link or restore the target record.',
    suggestionCycle: 'Remove one link in the cycle.',
    location: 'Location',
    rule: 'Rule',
    version: 'Version',
    english: 'English',
    portuguese: 'Português (Brasil)',
    projectManagement: 'Project management',
    projects: 'Projects',
    manageProjects: 'Manage your SRS projects before opening a workspace.',
    newProject: 'New project',
    newProjectHelp:
      'Choose a blank project or start with the complete example project template.',
    projectTemplate: 'Project template',
    blankTemplate: 'Blank project',
    exampleTemplate: 'SRS Tool example project',
    projectName: 'Project name',
    projectLanguage: 'Project language',
    create: 'Create',
    cancel: 'Cancel',
    activeProjects: 'Active projects',
    archivedProjects: 'Archived projects',
    openProject: 'Open project',
    deleteProject: 'Delete project',
    confirmDeleteProject:
      'Delete this project permanently? This action cannot be undone.',
    projectDeleted: 'Project deleted',
    projectLanguageEnglish: 'English',
    projectLanguagePortuguese: 'Português (Brasil)',
    projectArchived: 'Archived',
    projectActive: 'Active',
    noProjects:
      'No active projects. Create a project or create the example project.',
    projectRequirements: 'requirements',
    projectRevisions: 'revisions',
    backToProjects: 'Back to projects',
    help: 'Help',
    helpTitle: 'A practical guide to writing an SRS',
    helpIntro:
      'An SRS explains what a system must do and how people will verify it. Write one requirement per clear obligation.',
    helpWorkflow: 'Suggested workflow',
    helpStepOne: '1. Describe the project scope and stakeholders.',
    helpStepTwo: '2. Record stakeholder needs before writing requirements.',
    helpStepThree:
      '3. Write requirements with a source, acceptance criteria, and verification method.',
    helpStepFour: '4. Review findings, resolve gaps, and save a revision.',
    goodRequirement: 'Good requirement',
    goodRequirementExample:
      'The system shall preserve project changes after the browser is reloaded.',
    goodRequirementExplanation:
      'A good requirement identifies one obligation that a reviewer can observe and verify.',
    requirementTips: 'Writing tips',
    tipOne: 'Use “shall” for a mandatory system obligation.',
    tipTwo: 'Use one obligation per requirement.',
    tipThree:
      'Use observable and testable words. Avoid “fast”, “easy”, or “user-friendly” without a measure.',
    tipFour: 'Record why the requirement exists in the rationale field.',
    requirementManagement: 'Requirement management',
    requirementManagementHelp:
      'Search, filter, and open a requirement from the register. Use the editor after selecting a row.',
    searchRequirements: 'Search requirements',
    searchPlaceholder: 'FR-001 or traceability',
    filterStatus: 'Filter by status',
    filterType: 'Filter by type',
    allStatuses: 'All statuses',
    allTypes: 'All types',
    allVerification: 'All verification states',
    missingVerificationFilter: 'Missing verification',
    showingRequirements: 'Showing',
    ofRequirements: 'of',
    noMatchingRequirements: 'No requirements match the current filters.',
    editRequirement: 'Edit',
    selectRequirement: 'Select a requirement',
    selectRequirementHelp:
      'Use Edit in the register to open a requirement. Your selection will appear below the table.',
    backToRegister: 'Back to requirement register',
    requirementEditor: 'Requirement editor',
    requirementEditorHelp:
      'Complete the requirement in context. Changes are saved automatically in this browser.',
    requirementBasics: 'Requirement statement',
    requirementClassification: 'Classification',
    requirementEvidence: 'Evidence and traceability',
    doneEditing: 'Done editing',
    deleteRequirement: 'Delete requirement',
    confirmDeleteRequirement: 'Delete this requirement?',
    confirmDeleteRequirementHelp:
      'This removes the requirement and clears links to it from the project.',
    cancelDelete: 'Cancel',
    requirementDeleted: 'Requirement deleted',
  },
  'pt-BR': {
    language: 'Idioma',
    workspace: 'SRS Tool',
    document: 'Documento',
    overview: 'Visão geral',
    requirements: 'Requisitos',
    traceability: 'Rastreabilidade',
    reviews: 'Revisões',
    revisions: 'Versões',
    exportMarkdown: 'Exportar Markdown',
    exportReviewTitle: 'Revise antes de exportar',
    exportReviewHelp:
      'Revise estes achados antes de baixar. Você pode voltar ao documento ou baixar o estado atual mesmo assim.',
    exportFindings: 'achados',
    noExportFindings:
      'Nenhum achado de validação. O estado está pronto para baixar.',
    cancelExport: 'Voltar ao documento',
    downloadAnyway: 'Baixar estado',
    saveRevision: 'Salvar versão',
    changesSaved: 'As alterações são salvas neste navegador.',
    findings: 'achados',
    noFindings: 'Nenhum achado',
    quickFix: 'Abrir campo',
    projectContext: 'Contexto do projeto',
    projectFrame: 'Comece com um contexto claro para o projeto.',
    localDraft: 'Rascunho local',
    projectTitle: 'Título do projeto',
    scope: 'Escopo',
    scopePlaceholder: 'Declare o que esta especificação inclui e exclui.',
    stakeholders: 'Partes interessadas',
    stakeholder: 'Parte interessada',
    stakeholderPlaceholder: 'Informe uma pessoa ou grupo interessado',
    addStakeholder: 'Adicionar parte interessada',
    removeStakeholder: 'Remover',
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
    newSection: 'Nova seção',
    editEntry: 'Editar entrada',
    backToList: 'Voltar para a lista',
    deleteEntry: 'Excluir entrada',
    confirmDeleteEntry:
      'Excluir esta entrada permanentemente? Esta ação não pode ser desfeita.',
    untitledProject: 'Projeto SRS sem título',
    noValue: 'Não registrado',
    untitledRequirement: 'Requisito sem título',
    needStatementField: 'Declaração da necessidade',
    needSourceField: 'Fonte da necessidade',
    sectionTitleField: 'Título da seção',
    sectionDescriptionField: 'Descrição da seção',
    reviewerField: 'Revisor',
    decisionField: 'Decisão',
    rationaleField: 'Justificativa',
    verificationTitleField: 'Título da verificação',
    verificationMethodField: 'Método de verificação',
    verificationStatusField: 'Status da verificação',
    verificationEvidenceField: 'Evidência ou resultado',
    verificationRequirements: 'Requisitos desta verificação',
    helpVerificationRequirements:
      'O que informar: Os requisitos para os quais este registro fornece evidência.\n\nDica: Selecione todos os requisitos cobertos pela mesma evidência. Use Ctrl ou Command mais clique para selecionar vários requisitos.\n\nExemplo: Selecione FR-001 quando este registro verificar a criação de projetos.',
    waiverRationaleField: 'Justificativa da dispensa',
    closeHelp: 'Fechar',
    helpProjectTitle:
      'O que informar: O nome do produto ou sistema descrito por este documento.\n\nDica: Use o nome que as partes interessadas já reconhecem. Mantenha-o estável entre versões.\n\nExemplo: Portal de atendimento ao cliente',
    helpScope:
      'O que informar: As capacidades, usuários e limites cobertos por esta especificação. Declare o que está fora do escopo.\n\nDica: Use frases curtas. Não descreva detalhes de implementação, exceto quando limitarem a solução.\n\nExemplo: O portal gerencia chamados de clientes. Ele não oferece atendimento telefônico.',
    helpStakeholders:
      'O que informar: As pessoas ou grupos que usam, revisam, aprovam, mantêm ou são afetados pelo sistema. Informe um por linha.\n\nDica: Inclua usuários diretos e responsáveis por decisões.\n\nExemplo: Agente de suporte\nDono do produto\nRevisor de segurança',
    helpGlossary:
      'O que informar: Termos, abreviações ou palavras do domínio que os leitores precisam entender. Informe uma definição por linha.\n\nDica: Defina cada termo no contexto deste projeto. Não copie jargão pouco claro.\n\nExemplo: SLA — Acordo de nível de serviço para o tempo de resposta do suporte',
    helpNeedStatement:
      'O que informar: Uma necessidade de usuário ou negócio que o projeto deve atender. Descreva o resultado desejado, não uma solução.\n\nDica: Comece com “Um usuário precisa” ou “O negócio precisa”. Mantenha uma necessidade por entrada.\n\nExemplo: Um agente de suporte precisa acompanhar a conversa com o cliente em um só lugar.',
    helpNeedSource:
      'O que informar: A pessoa, atividade, decisão ou documento que forneceu a necessidade.\n\nDica: Use uma fonte que outro revisor possa localizar.\n\nExemplo: Workshop de suporte, 14/02/2025',
    helpSectionTitle:
      'O que informar: Um nome curto que diga o que a seção contém.\n\nDica: Use uma expressão nominal consistente. Evite nomes vagos como “Detalhes”.\n\nExemplo: Contexto do sistema e partes interessadas',
    helpSectionDescription:
      'O que informar: As informações que pertencem a esta seção do documento.\n\nDica: Descreva o resultado esperado para o leitor. Isso ajuda a manter o conteúdo na seção correta.\n\nExemplo: Descreva os limites do sistema, os atores externos e o ambiente de operação.',
    helpReviewer:
      'O que informar: A pessoa que tomou ou registrou a decisão de revisão.\n\nDica: Use um nome ou equipe que possa ser relacionado às evidências da revisão.\n\nExemplo: Ana Silva — Engenharia de requisitos',
    helpReviewTarget:
      'O que informar: O requisito coberto por esta decisão de revisão.\n\nDica: Selecione um requisito por decisão. Crie outra decisão quando o escopo for diferente.\n\nExemplo: FR-011',
    helpDecision:
      'O que informar: O resultado da revisão.\n\nDica: Aceite somente quando houver evidência suficiente. Use Precisa de alteração quando o autor deve atualizar o requisito.\n\nExemplo: Precisa de alteração',
    helpReviewRationale:
      'O que informar: As evidências e o raciocínio que apoiam a decisão.\n\nDica: Declare a condição observada e a próxima ação. Evite “parece bom” sem evidência.\n\nExemplo: A declaração é testável, mas os critérios de aceitação não definem o caso de erro.',
    helpWaiver:
      'O que informar: Por que a equipe aceita uma exceção de validação conhecida e quem a aceitou.\n\nDica: Inclua o risco ou uma ação de acompanhamento. A dispensa não remove o problema.\n\nExemplo: Aceito nesta versão porque a fonte está no registro de decisões aprovado. Adicionar o link antes da liberação.',
    helpVerificationTitle:
      'O que informar: Um nome curto para a atividade de verificação ou registro de evidência.\n\nDica: Nomeie o resultado que o revisor encontrará, não apenas a ferramenta de teste.\n\nExemplo: Teste de aceitação de criação de chamado',
    helpVerificationMethod:
      'O que informar: O método que fornecerá evidência para o requisito.\n\nDica: Use Teste para comportamento executável, Inspeção para documentos ou interfaces, Análise para resultados calculados e Demonstração para operação observada.\n\nExemplo: Inspeção',
    helpVerificationStatus:
      'O que informar: O estado atual do registro de verificação.\n\nDica: Use Planejado antes de existir evidência. Use Bloqueado quando uma dependência impedir a execução.\n\nExemplo: Aprovado',
    helpVerificationEvidence:
      'O que informar: O resultado, artefato ou referência que apoia o status da verificação.\n\nDica: Nomeie a evidência que um revisor pode inspecionar. Use uma referência curta quando o artefato completo estiver armazenado em outro local.\n\nExemplo: Execução de teste em 13/12/2026; todos os cenários de ciclo de vida passaram.',
    helpLanguage:
      'O que informar: O idioma da interface da aplicação.\n\nDica: Isso altera rótulos e orientações neste navegador. Não traduz o conteúdo do projeto.\n\nExemplo: English',
    projectLifecycle: 'Ciclo de vida do projeto',
    archivedProject: 'Projeto arquivado',
    activeProject: 'Projeto ativo',
    archivedHelp:
      'Projetos arquivados continuam disponíveis para exportação e revisão.',
    restoreProject: 'Restaurar projeto',
    archiveProject: 'Arquivar projeto',
    exportProject: 'Exportar arquivo',
    importProject: 'Importar arquivo do projeto',
    projectFileHelp:
      'Use um arquivo JSON para mover um projeto completo entre navegadores.',
    projectImported: 'Projeto importado',
    importFailed: 'Falha na importação',
    requirementRegister: 'Registro de requisitos',
    verifiableRequirements: 'Escreva requisitos que possam ser verificados.',
    addRequirement: 'Adicionar requisito',
    noRequirements: 'Ainda não há requisitos.',
    firstRequirement:
      'Adicione seu primeiro requisito para iniciar a autoria rastreável.',
    requirementDetails: 'Detalhes do requisito',
    title: 'Título',
    helpRequirementTitle:
      'O que informar: Um nome curto que identifique a capacidade ou condição.\n\nDica: Use uma expressão nominal. Evite começar com “Requisito para”.\n\nExemplo: Gerenciar projetos SRS',
    statement: 'Declaração',
    helpStatement:
      'O que informar: Uma obrigação que o sistema deve atender.\n\nDica: Use “deve” para comportamento obrigatório e inclua um ator e uma ação. Evite “e” quando ele juntar comportamentos separados.\n\nExemplo: O sistema deve permitir que um revisor aprove um requisito.',
    oneClearObligation: 'Use uma obrigação clara e testável.',
    type: 'Tipo',
    helpType:
      'O que informar: A categoria que melhor descreve o requisito.\n\nDica: Use Funcional para comportamento, Qualidade para uma característica mensurável e Restrição para uma regra ou condição tecnológica imposta.\n\nExemplo: “O sistema deve responder em até 2 segundos” é Qualidade.',
    functional: 'Funcional',
    quality: 'Qualidade',
    constraint: 'Restrição',
    priority: 'Prioridade',
    helpPriority:
      'O que informar: A prioridade de entrega acordada pela equipe.\n\nDica: Use Obrigatório somente quando a versão não puder ser aceita sem ele. Use Recomendado ou Opcional para impactos menores.\n\nExemplo: Recuperação de conta é Obrigatório quando usuários não podem acessar o produto sem ela.',
    must: 'Obrigatório',
    should: 'Recomendado',
    could: 'Opcional',
    status: 'Status',
    helpStatus:
      'O que informar: O estado atual do ciclo de vida do requisito.\n\nDica: Mantenha Rascunho enquanto o conteúdo estiver incompleto. Use Em revisão quando declaração, fonte, critérios e método estiverem prontos.\n\nExemplo: Em revisão',
    draft: 'Rascunho',
    review: 'Em revisão',
    approved: 'Aprovado',
    rejected: 'Rejeitado',
    verification: 'Verificação',
    helpVerification:
      'O que informar: O método que produzirá evidência objetiva.\n\nDica: Use Teste para comportamento executável, Inspeção para documentos ou interfaces, Análise para cálculos e Demonstração para operação observada.\n\nExemplo: Teste',
    selectMethod: 'Selecione o método',
    test: 'Teste',
    inspection: 'Inspeção',
    analysis: 'Análise',
    demonstration: 'Demonstração',
    planned: 'Planejado',
    passed: 'Aprovado',
    failed: 'Falhou',
    blocked: 'Bloqueado',
    missing: 'Ausente',
    source: 'Fonte',
    helpSource:
      'O que informar: A decisão, parte interessada, contrato, observação ou documento que apoia o requisito.\n\nDica: Nomeie uma fonte que outra pessoa possa localizar. Não use somente “reunião” ou “e-mail”.\n\nExemplo: Decisão de produto DEC-014, seção 3',
    sourcePlaceholder: 'Parte interessada, contrato, decisão ou referência',
    acceptanceCriteria: 'Critérios de aceitação',
    helpAcceptanceCriteria:
      'O que informar: Condições observáveis que provam que o requisito foi atendido.\n\nDica: Escreva condições que um revisor possa verificar sem adivinhar. Inclua casos normais e falhas importantes.\n\nExemplo: Dado um arquivo de projeto válido, o sistema o abre e mostra seu título em até 2 segundos.',
    rationale: 'Justificativa',
    helpRationale:
      'O que informar: Por que o requisito existe e qual problema ele resolve.\n\nDica: Relacione o motivo a uma necessidade, risco, decisão ou resultado de negócio.\n\nExemplo: Um registro único de projetos reduz requisitos duplicados e conflitantes.',
    relatedRequirements: 'Requisitos relacionados',
    helpRelatedRequirements:
      'O que informar: Requisitos que dependem deste requisito, o restringem ou o apoiam.\n\nDica: Adicione somente relações significativas. Verifique as duas direções antes de criar um vínculo.\n\nExemplo: Um requisito de relatório de rastreabilidade pode depender do registro de requisitos.',
    verificationRecords: 'Registros de verificação',
    helpVerificationRecords:
      'O que informar: Registros de verificação que contêm evidências para este requisito.\n\nDica: Relacione um registro que nomeie a atividade e o resultado. Não use um registro planejado como prova de conclusão.\n\nExemplo: VER-003 — Teste de aceitação de importação de projeto',
    helpStakeholderNeeds:
      'O que informar: Necessidades das partes interessadas que este requisito ajuda a atender.\n\nDica: Selecione toda necessidade direta, mas não crie vínculos somente porque dois itens usam palavras parecidas.\n\nExemplo: Um requisito de exportação apoia a necessidade de histórico recuperável do documento.',
    selectionHelp:
      'Dica: Selecione vários itens usando as caixas de seleção. Adicione somente relações diretamente apoiadas pelo documento.',
    addItem: 'Adicionar',
    addSelected: 'Adicionar selecionados',
    removeItem: 'Remover',
    noAvailableItems: 'Todos os itens disponíveis já estão selecionados.',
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
    reviewDecisions: 'Decisões de revisão',
    waiverHelp: 'Registre o motivo de cada exceção de validação aceita.',
    noWaivers: 'Nenhuma dispensa registrada.',
    immutableSnapshots: 'Versões imutáveis',
    exportSaved: 'Exporte um estado salvo do documento.',
    noRevisions: 'Salve uma versão nesta página após concluir uma revisão.',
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
    suggestionContent: 'Preencha os campos de título e declaração.',
    suggestionSource:
      'Registre a parte interessada, o contrato ou a decisão que apoia o requisito.',
    suggestionAcceptance: 'Descreva condições observáveis para a aceitação.',
    suggestionVerification:
      'Selecione teste, inspeção, análise ou demonstração.',
    suggestionDangling: 'Remova o vínculo ou restaure o registro de destino.',
    suggestionCycle: 'Remova um vínculo do ciclo.',
    location: 'Localização',
    rule: 'Regra',
    version: 'Versão',
    english: 'English',
    portuguese: 'Português (Brasil)',
    projectManagement: 'Gerenciamento de projetos',
    projects: 'Projetos',
    manageProjects:
      'Gerencie seus projetos de SRS antes de abrir um espaço de trabalho.',
    newProject: 'Novo projeto',
    newProjectHelp:
      'Escolha um projeto vazio ou comece com o projeto de exemplo completo.',
    projectTemplate: 'Modelo do projeto',
    blankTemplate: 'Projeto vazio',
    exampleTemplate: 'Projeto de exemplo do SRS Tool',
    projectName: 'Nome do projeto',
    projectLanguage: 'Idioma do projeto',
    create: 'Criar',
    cancel: 'Cancelar',
    activeProjects: 'Projetos ativos',
    archivedProjects: 'Projetos arquivados',
    openProject: 'Abrir projeto',
    deleteProject: 'Excluir projeto',
    confirmDeleteProject:
      'Excluir este projeto permanentemente? Esta ação não pode ser desfeita.',
    projectDeleted: 'Projeto excluído',
    projectLanguageEnglish: 'English',
    projectLanguagePortuguese: 'Português (Brasil)',
    projectArchived: 'Arquivado',
    projectActive: 'Ativo',
    noProjects:
      'Nenhum projeto ativo. Crie um projeto ou crie o projeto de exemplo.',
    projectRequirements: 'requisitos',
    projectRevisions: 'versões',
    backToProjects: 'Voltar aos projetos',
    help: 'Ajuda',
    helpTitle: 'Um guia prático para escrever uma SRS',
    helpIntro:
      'Uma SRS explica o que um sistema deve fazer e como as pessoas verificarão isso. Escreva um requisito para cada obrigação clara.',
    helpWorkflow: 'Fluxo sugerido',
    helpStepOne: '1. Descreva o escopo do projeto e as partes interessadas.',
    helpStepTwo: '2. Registre as necessidades antes de escrever os requisitos.',
    helpStepThree:
      '3. Escreva requisitos com fonte, critérios de aceitação e método de verificação.',
    helpStepFour:
      '4. Revise os achados, resolva as lacunas e salve uma versão.',
    goodRequirement: 'Bom requisito',
    goodRequirementExample:
      'O sistema deve preservar as alterações do projeto após o recarregamento do navegador.',
    goodRequirementExplanation:
      'Um bom requisito identifica uma obrigação que um revisor pode observar e verificar.',
    requirementTips: 'Dicas de escrita',
    tipOne: 'Use “deve” para uma obrigação obrigatória do sistema.',
    tipTwo: 'Use uma obrigação por requisito.',
    tipThree:
      'Use palavras observáveis e testáveis. Evite “rápido”, “fácil” ou “intuitivo” sem uma medida.',
    tipFour: 'Registre por que o requisito existe no campo de justificativa.',
    requirementManagement: 'Gerenciamento de requisitos',
    requirementManagementHelp:
      'Pesquise, filtre e abra um requisito no registro. Use o editor depois de selecionar uma linha.',
    searchRequirements: 'Pesquisar requisitos',
    searchPlaceholder: 'FR-001 ou rastreabilidade',
    filterStatus: 'Filtrar por status',
    filterType: 'Filtrar por tipo',
    allStatuses: 'Todos os status',
    allTypes: 'Todos os tipos',
    allVerification: 'Todos os estados de verificação',
    missingVerificationFilter: 'Sem verificação',
    showingRequirements: 'Exibindo',
    ofRequirements: 'de',
    noMatchingRequirements: 'Nenhum requisito corresponde aos filtros atuais.',
    editRequirement: 'Editar',
    selectRequirement: 'Selecione um requisito',
    selectRequirementHelp:
      'Use Editar no registro para abrir um requisito. A seleção aparecerá abaixo da tabela.',
    backToRegister: 'Voltar ao registro de requisitos',
    requirementEditor: 'Editor de requisito',
    requirementEditorHelp:
      'Complete o requisito no contexto. As alterações são salvas automaticamente neste navegador.',
    requirementBasics: 'Declaração do requisito',
    requirementClassification: 'Classificação',
    requirementEvidence: 'Evidências e rastreabilidade',
    doneEditing: 'Concluir edição',
    deleteRequirement: 'Excluir requisito',
    confirmDeleteRequirement: 'Excluir este requisito?',
    confirmDeleteRequirementHelp:
      'Isso remove o requisito e limpa os vínculos com ele no projeto.',
    cancelDelete: 'Cancelar',
    requirementDeleted: 'Requisito excluído',
  },
} as const;
type TranslationKey = keyof typeof translations.en;
export type Translation = (key: TranslationKey) => string;
const LanguageContext = createContext<
  | {
      language: Language;
      setLanguage: (language: Language) => void;
      t: Translation;
    }
  | undefined
>(undefined);
export function useTranslation() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('Language context is unavailable.');
  return context;
}

export function LanguageProvider({ children }: PropsWithChildren) {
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
      {children}
    </LanguageContext.Provider>
  );
}
