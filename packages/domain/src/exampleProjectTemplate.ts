import type { Project } from './index';

export const exampleProjectTemplate = {
  id: 'project-4b73dfc3-d94b-4f80-869f-39e92b0d4730',
  language: 'en',
  title: 'SRS Tool — Product Requirements Specification',
  scope:
    'SRS Tool is a local-first web application for authoring, reviewing, tracing, and exporting structured software requirements specifications. It supports project context, stakeholder needs, typed requirements, verification records, validation findings, reviews, waivers, revisions, JSON project backup, and deterministic Markdown export. The product targets engineers and reviewers who need a clear and recoverable requirements workflow without a hosted backend. PDF and DOCX conversion through Pandoc is optional and outside the static frontend boundary.',
  archived: false,
  stakeholders: [
    'Requirements engineer',
    'Software reviewer',
    'Project stakeholder',
    'Product owner',
    'Quality assurance engineer',
    'Application maintainer',
    'Accessibility reviewer',
    'Open-source maintainer',
  ],
  glossary: [
    'SRS — Software Requirements Specification',
    'Requirement — A verifiable statement of a capability, constraint, or quality property',
    'Traceability — A recorded link between a need, requirement, and verification record',
    'Finding — A validation result that identifies a possible issue or missing property',
    'Revision — An immutable snapshot of the project at a point in time',
    'FR — Functional requirement',
    'QR — Quality requirement',
    'CR — Constraint requirement',
    'Verification record — Evidence or a planned activity used to verify requirements',
    'Local-first — A workflow that remains useful without a remote service',
  ],
  needs: [
    {
      id: 'NEED-001',
      statement:
        'A requirements engineer needs one local workspace to author and maintain a complete SRS with stable identifiers.',
      source: 'Product discovery workshop',
    },
    {
      id: 'NEED-002',
      statement:
        'A reviewer needs clear validation findings that point to the field and action required.',
      source: 'Review workflow interview',
    },
    {
      id: 'NEED-003',
      statement:
        'A project stakeholder needs evidence that product needs map to approved requirements.',
      source: 'Traceability workshop',
    },
    {
      id: 'NEED-004',
      statement:
        'A quality assurance engineer needs verifiable acceptance criteria and recorded verification methods.',
      source: 'Quality planning workshop',
    },
    {
      id: 'NEED-005',
      statement:
        'An application maintainer needs a recoverable project file and immutable revision history.',
      source: 'Operations planning session',
    },
    {
      id: 'NEED-006',
      statement:
        'An open-source maintainer needs the tool to run locally without a hosted service or account.',
      source: 'Repository architecture decision',
    },
    {
      id: 'NEED-007',
      statement:
        'An accessibility reviewer needs keyboard-accessible controls, labels, focus states, and clear errors.',
      source: 'Accessibility review plan',
    },
    {
      id: 'NEED-008',
      statement:
        'A product owner needs concise exports that communicate scope, decisions, and requirement coverage.',
      source: 'Product governance review',
    },
  ],
  requirements: [
    {
      internalId: '26eddae9-14bb-45bd-9e59-417b3d1a1833',
      id: 'FR-001',
      title: 'Manage SRS projects',
      statement:
        'The system shall allow a user to create, edit, archive, delete, import, export, and open SRS projects with a title, scope, language, stakeholders, glossary, requirements, and revision history.',
      type: 'functional',
      rationale:
        'Project lifecycle management is the entry point for all SRS authoring work and must preserve user control over local project data.',
      source: 'Product decision DEC-001, Project management workflow',
      priority: 'must',
      status: 'approved',
      acceptanceCriteria:
        'Given a project title and language, the user can create the project, open it from the project manager, edit its context, export its JSON file, import the file, archive the project, and permanently delete it after confirmation.',
      verificationRecordIds: ['VER-001'],
      needIds: ['NEED-001'],
      relatedRequirementIds: [],
      verificationMethod: 'inspection',
    },
    {
      internalId: '65970a3e-8935-453d-8cac-c0914515f962',
      id: 'FR-002',
      title: 'Author requirements',
      statement:
        'The system shall allow a user to create, edit, and delete requirements with a stable identifier, title, statement, type, priority, status, source, rationale, acceptance criteria, and verification method.',
      type: 'functional',
      rationale:
        'A complete requirement record is necessary for controlled SRS authoring.',
      source: 'SRS Tool product decision and stakeholder review record',
      priority: 'must',
      status: 'approved',
      acceptanceCriteria:
        'Given an open project, the user can create a requirement, edit every supported field, save the changes locally, and delete the requirement after confirmation.',
      verificationRecordIds: ['VER-002'],
      needIds: ['NEED-001'],
      relatedRequirementIds: [],
      verificationMethod: 'test',
    },
    {
      internalId: '345c448d-5b3e-41e6-9393-f1fc932ceea3',
      id: 'FR-003',
      title: 'Assign typed identifiers',
      statement:
        'The system shall assign an independent human-readable identifier sequence for functional, quality, and constraint requirements.',
      type: 'functional',
      rationale:
        'Typed identifiers make requirement categories visible and prevent sequence collisions.',
      source: 'SRS Tool product decision and stakeholder review record',
      priority: 'must',
      status: 'approved',
      acceptanceCriteria:
        'The first functional, quality, and constraint requirements are identified as FR-001, QR-001, and CR-001, and changing a type updates the identifier prefix without changing the internal ID.',
      verificationRecordIds: ['VER-002'],
      needIds: ['NEED-002'],
      relatedRequirementIds: [],
      verificationMethod: 'inspection',
    },
    {
      internalId: '34b5cb1e-4486-4d07-bd3a-e97dbfe67b74',
      id: 'FR-004',
      title: 'Search and filter requirements',
      statement:
        'The system shall allow a user to search the requirement register and filter it by status, type, and verification state.',
      type: 'functional',
      rationale:
        'A searchable register reduces review effort for projects with many requirements.',
      source: 'SRS Tool product decision and stakeholder review record',
      priority: 'should',
      status: 'approved',
      acceptanceCriteria:
        'The register shows only entries that match the search text and selected filters, and clearing the filters restores the complete list.',
      verificationRecordIds: ['VER-002'],
      needIds: ['NEED-003'],
      relatedRequirementIds: [],
      verificationMethod: 'test',
    },
    {
      internalId: '86f12795-150c-4a69-aad1-7db5af9e0ea5',
      id: 'FR-005',
      title: 'Maintain stakeholder traceability',
      statement:
        'The system shall allow a user to link a requirement to one or more stakeholder needs and remove each link explicitly.',
      type: 'functional',
      rationale:
        'Traceability shows why a requirement exists and supports impact analysis.',
      source: 'SRS Tool product decision and stakeholder review record',
      priority: 'must',
      status: 'approved',
      acceptanceCriteria:
        'A requirement editor displays its selected needs, supports adding a need through the selection dialog, and removes a selected link without changing the need record.',
      verificationRecordIds: ['VER-002'],
      needIds: ['NEED-004'],
      relatedRequirementIds: [],
      verificationMethod: 'test',
    },
    {
      internalId: 'fed51f82-a3aa-4e2a-b48c-9474d7bdc3b8',
      id: 'FR-006',
      title: 'Maintain verification traceability',
      statement:
        'The system shall allow a user to link a requirement to one or more verification records and maintain the link in both directions.',
      type: 'functional',
      rationale:
        'Bidirectional verification links prevent evidence from becoming disconnected from requirements.',
      source: 'SRS Tool product decision and stakeholder review record',
      priority: 'must',
      status: 'approved',
      acceptanceCriteria:
        'Selecting a verification record from the requirement editor shows the relationship in the verification management screen, and removing it updates both records.',
      verificationRecordIds: ['VER-003'],
      needIds: ['NEED-005'],
      relatedRequirementIds: ['FR-005'],
      verificationMethod: 'test',
    },
    {
      internalId: 'e40080b3-d8e7-4945-9ac7-9385a77bf016',
      id: 'FR-007',
      title: 'Run validation findings',
      statement:
        'The system shall identify structural and writing findings for incomplete, inconsistent, or weak project content.',
      type: 'functional',
      rationale:
        'Automated findings provide repeatable review support without silently rewriting author content.',
      source: 'SRS Tool product decision and stakeholder review record',
      priority: 'must',
      status: 'approved',
      acceptanceCriteria:
        'The application reports a finding with a rule identifier, severity, explanation, location, and suggested correction when a project violates a supported validation rule.',
      verificationRecordIds: ['VER-003'],
      needIds: ['NEED-006'],
      relatedRequirementIds: [],
      verificationMethod: 'test',
    },
    {
      internalId: 'c6097eb0-eb0b-4b0d-a6d6-3ddb64d1e0f6',
      id: 'FR-008',
      title: 'Open validation quick fixes',
      statement:
        'The system shall provide an action that opens the affected requirement field from a validation finding.',
      type: 'functional',
      rationale:
        'Direct navigation reduces the time required to resolve validation issues.',
      source: 'SRS Tool product decision and stakeholder review record',
      priority: 'must',
      status: 'approved',
      acceptanceCriteria:
        'Activating a finding quick fix opens the requirement editor and focuses the field named by the finding.',
      verificationRecordIds: ['VER-003'],
      needIds: ['NEED-007'],
      relatedRequirementIds: ['FR-007'],
      verificationMethod: 'test',
    },
    {
      internalId: '0a3cb316-6e4c-4a3f-874b-c245c12e87e5',
      id: 'FR-009',
      title: 'Record human reviews',
      statement:
        'The system shall record review decisions with a reviewer, decision, rationale, and date.',
      type: 'functional',
      rationale:
        'Human review records provide accountable evidence beyond automated checks.',
      source: 'SRS Tool product decision and stakeholder review record',
      priority: 'must',
      status: 'approved',
      acceptanceCriteria:
        'A reviewer can add, edit, and delete a review decision, and the decision remains associated with the project after reload.',
      verificationRecordIds: ['VER-003'],
      needIds: ['NEED-008'],
      relatedRequirementIds: [],
      verificationMethod: 'inspection',
    },
    {
      internalId: '74d20457-65f0-429e-b6f1-b8e6edf082e4',
      id: 'FR-010',
      title: 'Record rule waivers',
      statement:
        'The system shall allow an authorized reviewer to record a rationale for accepting a validation rule exception at a project location.',
      type: 'functional',
      rationale:
        'Explicit waivers prevent accepted exceptions from being mistaken for missing review work.',
      source: 'SRS Tool product decision and stakeholder review record',
      priority: 'should',
      status: 'approved',
      acceptanceCriteria:
        'A waived finding shows the waiver rationale and can be reviewed with the rule ID and location that it covers.',
      verificationRecordIds: ['VER-003'],
      needIds: ['NEED-001'],
      relatedRequirementIds: [],
      verificationMethod: 'inspection',
    },
    {
      internalId: '4ce405ae-ae89-44ac-adca-1fba0df05e74',
      id: 'FR-011',
      title: 'Save revision snapshots',
      statement:
        'The system shall save an immutable revision snapshot containing the project content and deterministic Markdown at the time of saving.',
      type: 'functional',
      rationale:
        'Revision snapshots support recovery, review baselines, and reproducible exports.',
      source: 'SRS Tool product decision and stakeholder review record',
      priority: 'must',
      status: 'approved',
      acceptanceCriteria:
        'Saving a revision creates a dated snapshot, and later project edits do not change the stored snapshot Markdown.',
      verificationRecordIds: ['VER-004'],
      needIds: ['NEED-002'],
      relatedRequirementIds: [],
      verificationMethod: 'test',
    },
    {
      internalId: '88340d0d-ec17-4bbd-844c-480473200733',
      id: 'FR-012',
      title: 'Export and import project files',
      statement:
        'The system shall export a complete project file and import that file into another browser session without losing identifiers or traceability links.',
      type: 'functional',
      rationale:
        'Portable project files provide backup and local-first recovery.',
      source: 'SRS Tool product decision and stakeholder review record',
      priority: 'must',
      status: 'approved',
      acceptanceCriteria:
        'Exporting and importing a project preserves the project ID, requirements, stakeholder needs, verification records, revisions, and relationships.',
      verificationRecordIds: ['VER-001'],
      needIds: ['NEED-003'],
      relatedRequirementIds: ['FR-011'],
      verificationMethod: 'test',
    },
    {
      internalId: '38b14edf-0d83-4c18-97a7-eaf129b9e879',
      id: 'FR-013',
      title: 'Export deterministic Markdown',
      statement:
        'The system shall export the complete project as deterministic UTF-8 Markdown for identical project snapshots.',
      type: 'functional',
      rationale:
        'Deterministic Markdown supports review, version control, and downstream document processing.',
      source: 'SRS Tool product decision and stakeholder review record',
      priority: 'must',
      status: 'approved',
      acceptanceCriteria:
        'Two Markdown exports from the same unchanged project have identical content and include project context, requirements, verification, review, and traceability information.',
      verificationRecordIds: ['VER-004'],
      needIds: ['NEED-004'],
      relatedRequirementIds: [],
      verificationMethod: 'test',
    },
    {
      internalId: '859ab8ce-66bf-4880-98fa-053c1313a483',
      id: 'QR-001',
      title: 'Protect local authoring data',
      statement:
        'The application shall store project data in the local browser and shall not require a remote service for authoring, validation, import, or Markdown export.',
      type: 'quality',
      rationale:
        'Local-first operation reduces deployment and data-sharing requirements.',
      source: 'SRS Tool architecture decision ADR-001',
      priority: 'must',
      status: 'approved',
      acceptanceCriteria:
        'The core workflow creates, edits, validates, imports, and exports a project while the application has no API connection.',
      verificationRecordIds: ['VER-005'],
      needIds: ['NEED-006'],
      relatedRequirementIds: [],
      verificationMethod: 'inspection',
    },
    {
      internalId: '6f6ecd47-4061-40ad-9a98-16d4f3d034ba',
      id: 'QR-002',
      title: 'Provide accessible authoring controls',
      statement:
        'The application shall provide labelled controls, keyboard navigation, visible focus, accessible status feedback, and contextual help for every authoring form.',
      type: 'quality',
      rationale:
        'Accessible controls are required for inclusive and reliable authoring.',
      source: 'SRS Tool product decision and stakeholder review record',
      priority: 'must',
      status: 'approved',
      acceptanceCriteria:
        'A keyboard-only user can navigate each form, identify every control, open field help in a modal, and reach validation quick fixes.',
      verificationRecordIds: ['VER-005'],
      needIds: ['NEED-007'],
      relatedRequirementIds: [],
      verificationMethod: 'inspection',
    },
    {
      internalId: 'a76affa9-1abf-4539-b4dc-6946e84c602f',
      id: 'CR-001',
      title: 'Use Simplified Technical English',
      statement:
        'The application shall use clear, concise, and consistent technical language based on Simplified Technical English principles.',
      type: 'constraint',
      rationale:
        'Clear language reduces ambiguity for inexperienced requirements authors.',
      source: 'SRS Tool product decision and stakeholder review record',
      priority: 'must',
      status: 'approved',
      acceptanceCriteria:
        'User-facing labels, guidance, validation messages, and example content use short active sentences and consistent terms without claiming formal ASD-STE100 compliance.',
      verificationRecordIds: ['VER-005'],
      needIds: ['NEED-008'],
      relatedRequirementIds: [],
      verificationMethod: 'inspection',
    },
    {
      internalId: '1d9460f4-5476-43c1-b65d-33a1733f55dc',
      id: 'CR-002',
      title: 'Support English and Brazilian Portuguese',
      statement:
        'The application shall provide English and Brazilian Portuguese interface languages and preserve each project language.',
      type: 'constraint',
      rationale:
        'Bilingual support makes the tool usable by its target authoring community.',
      source: 'SRS Tool product decision and stakeholder review record',
      priority: 'must',
      status: 'approved',
      acceptanceCriteria:
        'Changing the interface language updates labels and guidance, and a project reopened from the project manager retains its selected project language.',
      verificationRecordIds: ['VER-005'],
      needIds: ['NEED-008'],
      relatedRequirementIds: [],
      verificationMethod: 'inspection',
    },
  ],
  verificationRecords: [
    {
      id: 'VER-001',
      title: 'Project lifecycle acceptance test',
      method: 'test',
      evidence:
        'UI walkthrough of create, open, edit, archive, export, import, and delete flows completed in the local browser.',
      status: 'passed',
    },
    {
      id: 'VER-002',
      title: 'Requirement authoring acceptance test',
      method: 'test',
      evidence:
        'UI walkthrough confirmed requirement creation, field editing, type-specific IDs, relationship selection, and confirmed deletion.',
      status: 'passed',
    },
    {
      id: 'VER-003',
      title: 'Validation and review inspection',
      method: 'inspection',
      evidence:
        'Traceability view reported no unresolved findings after review and the project contains accepted review decisions.',
      status: 'passed',
    },
    {
      id: 'VER-004',
      title: 'Revision and Markdown export test',
      method: 'test',
      evidence:
        'Revision 1 saved a deterministic Markdown snapshot containing project context, requirements, traceability, verification, and review decisions.',
      status: 'passed',
    },
    {
      id: 'VER-005',
      title: 'Quality and language inspection',
      method: 'inspection',
      evidence:
        'Inspection confirmed local-first operation, bilingual interface support, contextual form help, accessible controls, and Simplified Technical English guidance.',
      status: 'passed',
    },
  ],
  reviewDecisions: [
    {
      id: 'REVIEW-001',
      reviewer: 'Requirements review board',
      decision: 'accepted',
      rationale:
        'The project context, traceability inputs, typed requirements, verification records, and validation results provide a coherent baseline for implementation and review.',
      createdAt: '2026-12-13T22:19:48.351Z',
    },
    {
      id: 'REVIEW-002',
      reviewer: 'Quality assurance lead',
      decision: 'accepted',
      rationale:
        'Project lifecycle behavior has explicit acceptance criteria and inspection evidence. The requirement is approved for the example baseline.',
      createdAt: '2026-12-13T22:20:43.615Z',
      requirementId: 'FR-001',
    },
  ],
  waivers: [],
  revisions: [
    {
      id: 'revision-2026-12-13T22:20:51.531Z',
      createdAt: '2026-12-13T22:20:51.531Z',
      label: 'Revision 1',
      markdown:
        '# SRS Tool — Product Requirements Specification\n\n## Scope {#scope}\n\nSRS Tool is a local-first web application for authoring, reviewing, tracing, and exporting structured software requirements specifications. It supports project context, stakeholder needs, typed requirements, verification records, validation findings, reviews, waivers, revisions, JSON project backup, and deterministic Markdown export. The product targets engineers and reviewers who need a clear and recoverable requirements workflow without a hosted backend. PDF and DOCX conversion through Pandoc is optional and outside the static frontend boundary.\n\n## Stakeholders\n\n- Requirements engineer\n- Software reviewer\n- Project stakeholder\n- Product owner\n- Quality assurance engineer\n- Application maintainer\n- Accessibility reviewer\n- Open-source maintainer\n\n## Glossary\n\n- SRS — Software Requirements Specification\n- Requirement — A verifiable statement of a capability, constraint, or quality property\n- Traceability — A recorded link between a need, requirement, and verification record\n- Finding — A validation result that identifies a possible issue or missing property\n- Revision — An immutable snapshot of the project at a point in time\n- FR — Functional requirement\n- QR — Quality requirement\n- CR — Constraint requirement\n- Verification record — Evidence or a planned activity used to verify requirements\n- Local-first — A workflow that remains useful without a remote service\n\n## Stakeholder needs\n\n| ID | Need | Source |\n| --- | --- | --- |\n| NEED-001 | A requirements engineer needs one local workspace to author and maintain a complete SRS with stable identifiers. | Product discovery workshop |\n| NEED-002 | A reviewer needs clear validation findings that point to the field and action required. | Review workflow interview |\n| NEED-003 | A project stakeholder needs evidence that product needs map to approved requirements. | Traceability workshop |\n| NEED-004 | A quality assurance engineer needs verifiable acceptance criteria and recorded verification methods. | Quality planning workshop |\n| NEED-005 | An application maintainer needs a recoverable project file and immutable revision history. | Operations planning session |\n| NEED-006 | An open-source maintainer needs the tool to run locally without a hosted service or account. | Repository architecture decision |\n| NEED-007 | An accessibility reviewer needs keyboard-accessible controls, labels, focus states, and clear errors. | Accessibility review plan |\n| NEED-008 | A product owner needs concise exports that communicate scope, decisions, and requirement coverage. | Product governance review |\n\n## Introduction {#section-1}\n\n_No content recorded._\n\n## System context and stakeholders {#section-2}\n\n_No content recorded._\n\n## Functional requirements {#section-3}\n\n_No content recorded._\n\n## Quality requirements {#section-4}\n\n_No content recorded._\n\n## Verification and traceability {#section-5}\n\n_No content recorded._\n\n## Requirements\n\n### FR-001: Manage SRS projects {#fr-001}\n\n**Statement:** The system shall allow a user to create, edit, archive, delete, import, export, and open SRS projects with a title, scope, language, stakeholders, glossary, requirements, and revision history.\n\n- Internal ID: 26eddae9-14bb-45bd-9e59-417b3d1a1833\n- Type: functional\n- Priority: must\n- Status: approved\n- Source: Product decision DEC-001, Project management workflow\n- Rationale: Project lifecycle management is the entry point for all SRS authoring work and must preserve user control over local project data.\n- Verification: inspection\n- Verification records: VER-001\n- Related requirements: None\n- Acceptance criteria: Given a project title and language, the user can create the project, open it from the project manager, edit its context, export its JSON file, import the file, archive the project, and permanently delete it after confirmation.\n\n### FR-002: Author requirements {#fr-002}\n\n**Statement:** The system shall allow a user to create, edit, and delete requirements with a stable identifier, title, statement, type, priority, status, source, rationale, acceptance criteria, and verification method.\n\n- Internal ID: 65970a3e-8935-453d-8cac-c0914515f962\n- Type: functional\n- Priority: must\n- Status: approved\n- Source: SRS Tool product decision and stakeholder review record\n- Rationale: A complete requirement record is necessary for controlled SRS authoring.\n- Verification: test\n- Verification records: VER-002\n- Related requirements: None\n- Acceptance criteria: Given an open project, the user can create a requirement, edit every supported field, save the changes locally, and delete the requirement after confirmation.\n\n### FR-003: Assign typed identifiers {#fr-003}\n\n**Statement:** The system shall assign an independent human-readable identifier sequence for functional, quality, and constraint requirements.\n\n- Internal ID: 345c448d-5b3e-41e6-9393-f1fc932ceea3\n- Type: functional\n- Priority: must\n- Status: approved\n- Source: SRS Tool product decision and stakeholder review record\n- Rationale: Typed identifiers make requirement categories visible and prevent sequence collisions.\n- Verification: inspection\n- Verification records: VER-002\n- Related requirements: None\n- Acceptance criteria: The first functional, quality, and constraint requirements are identified as FR-001, QR-001, and CR-001, and changing a type updates the identifier prefix without changing the internal ID.\n\n### FR-004: Search and filter requirements {#fr-004}\n\n**Statement:** The system shall allow a user to search the requirement register and filter it by status, type, and verification state.\n\n- Internal ID: 34b5cb1e-4486-4d07-bd3a-e97dbfe67b74\n- Type: functional\n- Priority: should\n- Status: approved\n- Source: SRS Tool product decision and stakeholder review record\n- Rationale: A searchable register reduces review effort for projects with many requirements.\n- Verification: test\n- Verification records: VER-002\n- Related requirements: None\n- Acceptance criteria: The register shows only entries that match the search text and selected filters, and clearing the filters restores the complete list.\n\n### FR-005: Maintain stakeholder traceability {#fr-005}\n\n**Statement:** The system shall allow a user to link a requirement to one or more stakeholder needs and remove each link explicitly.\n\n- Internal ID: 86f12795-150c-4a69-aad1-7db5af9e0ea5\n- Type: functional\n- Priority: must\n- Status: approved\n- Source: SRS Tool product decision and stakeholder review record\n- Rationale: Traceability shows why a requirement exists and supports impact analysis.\n- Verification: test\n- Verification records: VER-002\n- Related requirements: None\n- Acceptance criteria: A requirement editor displays its selected needs, supports adding a need through the selection dialog, and removes a selected link without changing the need record.\n\n### FR-006: Maintain verification traceability {#fr-006}\n\n**Statement:** The system shall allow a user to link a requirement to one or more verification records and maintain the link in both directions.\n\n- Internal ID: fed51f82-a3aa-4e2a-b48c-9474d7bdc3b8\n- Type: functional\n- Priority: must\n- Status: approved\n- Source: SRS Tool product decision and stakeholder review record\n- Rationale: Bidirectional verification links prevent evidence from becoming disconnected from requirements.\n- Verification: test\n- Verification records: VER-003\n- Related requirements: None\n- Acceptance criteria: Selecting a verification record from the requirement editor shows the relationship in the verification management screen, and removing it updates both records.\n\n### FR-007: Run validation findings {#fr-007}\n\n**Statement:** The system shall identify structural and writing findings for incomplete, inconsistent, or weak project content.\n\n- Internal ID: e40080b3-d8e7-4945-9ac7-9385a77bf016\n- Type: functional\n- Priority: must\n- Status: approved\n- Source: SRS Tool product decision and stakeholder review record\n- Rationale: Automated findings provide repeatable review support without silently rewriting author content.\n- Verification: test\n- Verification records: VER-003\n- Related requirements: None\n- Acceptance criteria: The application reports a finding with a rule identifier, severity, explanation, location, and suggested correction when a project violates a supported validation rule.\n\n### FR-008: Open validation quick fixes {#fr-008}\n\n**Statement:** The system shall provide an action that opens the affected requirement field from a validation finding.\n\n- Internal ID: c6097eb0-eb0b-4b0d-a6d6-3ddb64d1e0f6\n- Type: functional\n- Priority: must\n- Status: approved\n- Source: SRS Tool product decision and stakeholder review record\n- Rationale: Direct navigation reduces the time required to resolve validation issues.\n- Verification: test\n- Verification records: VER-003\n- Related requirements: None\n- Acceptance criteria: Activating a finding quick fix opens the requirement editor and focuses the field named by the finding.\n\n### FR-009: Record human reviews {#fr-009}\n\n**Statement:** The system shall record review decisions with a reviewer, decision, rationale, and date.\n\n- Internal ID: 0a3cb316-6e4c-4a3f-874b-c245c12e87e5\n- Type: functional\n- Priority: must\n- Status: approved\n- Source: SRS Tool product decision and stakeholder review record\n- Rationale: Human review records provide accountable evidence beyond automated checks.\n- Verification: inspection\n- Verification records: VER-003\n- Related requirements: None\n- Acceptance criteria: A reviewer can add, edit, and delete a review decision, and the decision remains associated with the project after reload.\n\n### FR-010: Record rule waivers {#fr-010}\n\n**Statement:** The system shall allow an authorized reviewer to record a rationale for accepting a validation rule exception at a project location.\n\n- Internal ID: 74d20457-65f0-429e-b6f1-b8e6edf082e4\n- Type: functional\n- Priority: should\n- Status: approved\n- Source: SRS Tool product decision and stakeholder review record\n- Rationale: Explicit waivers prevent accepted exceptions from being mistaken for missing review work.\n- Verification: inspection\n- Verification records: VER-003\n- Related requirements: None\n- Acceptance criteria: A waived finding shows the waiver rationale and can be reviewed with the rule ID and location that it covers.\n\n### FR-011: Save revision snapshots {#fr-011}\n\n**Statement:** The system shall save an immutable revision snapshot containing the project content and deterministic Markdown at the time of saving.\n\n- Internal ID: 4ce405ae-ae89-44ac-adca-1fba0df05e74\n- Type: functional\n- Priority: must\n- Status: approved\n- Source: SRS Tool product decision and stakeholder review record\n- Rationale: Revision snapshots support recovery, review baselines, and reproducible exports.\n- Verification: test\n- Verification records: VER-004\n- Related requirements: None\n- Acceptance criteria: Saving a revision creates a dated snapshot, and later project edits do not change the stored snapshot Markdown.\n\n### FR-012: Export and import project files {#fr-012}\n\n**Statement:** The system shall export a complete project file and import that file into another browser session without losing identifiers or traceability links.\n\n- Internal ID: 88340d0d-ec17-4bbd-844c-480473200733\n- Type: functional\n- Priority: must\n- Status: approved\n- Source: SRS Tool product decision and stakeholder review record\n- Rationale: Portable project files provide backup and local-first recovery.\n- Verification: test\n- Verification records: VER-001\n- Related requirements: None\n- Acceptance criteria: Exporting and importing a project preserves the project ID, requirements, stakeholder needs, verification records, revisions, and relationships.\n\n### FR-013: Export deterministic Markdown {#fr-013}\n\n**Statement:** The system shall export the complete project as deterministic UTF-8 Markdown for identical project snapshots.\n\n- Internal ID: 38b14edf-0d83-4c18-97a7-eaf129b9e879\n- Type: functional\n- Priority: must\n- Status: approved\n- Source: SRS Tool product decision and stakeholder review record\n- Rationale: Deterministic Markdown supports review, version control, and downstream document processing.\n- Verification: test\n- Verification records: VER-004\n- Related requirements: None\n- Acceptance criteria: Two Markdown exports from the same unchanged project have identical content and include project context, requirements, verification, review, and traceability information.\n\n### QR-001: Protect local authoring data {#qr-001}\n\n**Statement:** The application shall store project data in the local browser and shall not require a remote service for authoring, validation, import, or Markdown export.\n\n- Internal ID: 859ab8ce-66bf-4880-98fa-053c1313a483\n- Type: quality\n- Priority: must\n- Status: approved\n- Source: SRS Tool architecture decision ADR-001\n- Rationale: Local-first operation reduces deployment and data-sharing requirements.\n- Verification: inspection\n- Verification records: VER-005\n- Related requirements: None\n- Acceptance criteria: The core workflow creates, edits, validates, imports, and exports a project while the application has no API connection.\n\n### QR-002: Provide accessible authoring controls {#qr-002}\n\n**Statement:** The application shall provide labelled controls, keyboard navigation, visible focus, accessible status feedback, and contextual help for every authoring form.\n\n- Internal ID: 6f6ecd47-4061-40ad-9a98-16d4f3d034ba\n- Type: quality\n- Priority: must\n- Status: approved\n- Source: SRS Tool product decision and stakeholder review record\n- Rationale: Accessible controls are required for inclusive and reliable authoring.\n- Verification: inspection\n- Verification records: VER-005\n- Related requirements: None\n- Acceptance criteria: A keyboard-only user can navigate each form, identify every control, open field help in a modal, and reach validation quick fixes.\n\n### CR-001: Use Simplified Technical English {#cr-001}\n\n**Statement:** The application shall use clear, concise, and consistent technical language based on Simplified Technical English principles.\n\n- Internal ID: a76affa9-1abf-4539-b4dc-6946e84c602f\n- Type: constraint\n- Priority: must\n- Status: approved\n- Source: SRS Tool product decision and stakeholder review record\n- Rationale: Clear language reduces ambiguity for inexperienced requirements authors.\n- Verification: inspection\n- Verification records: VER-005\n- Related requirements: None\n- Acceptance criteria: User-facing labels, guidance, validation messages, and example content use short active sentences and consistent terms without claiming formal ASD-STE100 compliance.\n\n### CR-002: Support English and Brazilian Portuguese {#cr-002}\n\n**Statement:** The application shall provide English and Brazilian Portuguese interface languages and preserve each project language.\n\n- Internal ID: 1d9460f4-5476-43c1-b65d-33a1733f55dc\n- Type: constraint\n- Priority: must\n- Status: approved\n- Source: SRS Tool product decision and stakeholder review record\n- Rationale: Bilingual support makes the tool usable by its target authoring community.\n- Verification: inspection\n- Verification records: VER-005\n- Related requirements: None\n- Acceptance criteria: Changing the interface language updates labels and guidance, and a project reopened from the project manager retains its selected project language.\n\n## Traceability matrix\n\n| Requirement | Stakeholder needs | Verification |\n| --- | --- | --- |\n| [FR-001](#fr-001) | NEED-001 | inspection |\n| [FR-002](#fr-002) | NEED-001 | test |\n| [FR-003](#fr-003) | NEED-002 | inspection |\n| [FR-004](#fr-004) | NEED-003 | test |\n| [FR-005](#fr-005) | NEED-004 | test |\n| [FR-006](#fr-006) | NEED-005 | test |\n| [FR-007](#fr-007) | NEED-006 | test |\n| [FR-008](#fr-008) | NEED-007 | test |\n| [FR-009](#fr-009) | NEED-008 | inspection |\n| [FR-010](#fr-010) | NEED-001 | inspection |\n| [FR-011](#fr-011) | NEED-002 | test |\n| [FR-012](#fr-012) | NEED-003 | test |\n| [FR-013](#fr-013) | NEED-004 | test |\n| [QR-001](#qr-001) | NEED-006 | inspection |\n| [QR-002](#qr-002) | NEED-007 | inspection |\n| [CR-001](#cr-001) | NEED-008 | inspection |\n| [CR-002](#cr-002) | NEED-008 | inspection |\n\n## Verification records\n\n| ID | Title | Method | Status | Evidence |\n| --- | --- | --- | --- | --- |\n| VER-001 | Project lifecycle acceptance test | test | passed | Not recorded |\n| VER-002 | Requirement authoring acceptance test | test | passed | Not recorded |\n| VER-003 | Validation and review inspection | inspection | passed | Not recorded |\n| VER-004 | Revision and Markdown export test | test | passed | Not recorded |\n| VER-005 | Quality and language inspection | inspection | passed | Not recorded |\n\n## Review decisions\n\n- accepted: Project — The project context, traceability inputs, typed requirements, verification records, and validation results provide a coherent baseline for implementation and review. (Reviewer: Requirements review board; Date: 2026-12-13T22:19:48.351Z)\n- accepted: FR-001 — Project lifecycle behavior has explicit acceptance criteria and inspection evidence. The requirement is approved for the example baseline. (Reviewer: Quality assurance lead; Date: 2026-12-13T22:20:43.615Z)\n',
    },
    {
      id: 'revision-2026-12-13T22:29:09.129Z',
      createdAt: '2026-12-13T22:29:09.129Z',
      label: 'Revision 2',
      markdown:
        '# SRS Tool — Product Requirements Specification\n\n## Scope {#scope}\n\nSRS Tool is a local-first web application for authoring, reviewing, tracing, and exporting structured software requirements specifications. It supports project context, stakeholder needs, typed requirements, verification records, validation findings, reviews, waivers, revisions, JSON project backup, and deterministic Markdown export. The product targets engineers and reviewers who need a clear and recoverable requirements workflow without a hosted backend. PDF and DOCX conversion through Pandoc is optional and outside the static frontend boundary.\n\n## Stakeholders\n\n- Requirements engineer\n- Software reviewer\n- Project stakeholder\n- Product owner\n- Quality assurance engineer\n- Application maintainer\n- Accessibility reviewer\n- Open-source maintainer\n\n## Glossary\n\n- SRS — Software Requirements Specification\n- Requirement — A verifiable statement of a capability, constraint, or quality property\n- Traceability — A recorded link between a need, requirement, and verification record\n- Finding — A validation result that identifies a possible issue or missing property\n- Revision — An immutable snapshot of the project at a point in time\n- FR — Functional requirement\n- QR — Quality requirement\n- CR — Constraint requirement\n- Verification record — Evidence or a planned activity used to verify requirements\n- Local-first — A workflow that remains useful without a remote service\n\n## Stakeholder needs\n\n| ID | Need | Source |\n| --- | --- | --- |\n| NEED-001 | A requirements engineer needs one local workspace to author and maintain a complete SRS with stable identifiers. | Product discovery workshop |\n| NEED-002 | A reviewer needs clear validation findings that point to the field and action required. | Review workflow interview |\n| NEED-003 | A project stakeholder needs evidence that product needs map to approved requirements. | Traceability workshop |\n| NEED-004 | A quality assurance engineer needs verifiable acceptance criteria and recorded verification methods. | Quality planning workshop |\n| NEED-005 | An application maintainer needs a recoverable project file and immutable revision history. | Operations planning session |\n| NEED-006 | An open-source maintainer needs the tool to run locally without a hosted service or account. | Repository architecture decision |\n| NEED-007 | An accessibility reviewer needs keyboard-accessible controls, labels, focus states, and clear errors. | Accessibility review plan |\n| NEED-008 | A product owner needs concise exports that communicate scope, decisions, and requirement coverage. | Product governance review |\n\n## Introduction {#section-1}\n\n_No content recorded._\n\n## System context and stakeholders {#section-2}\n\nDescribe the users, stakeholder responsibilities, operating context, deployment boundary, external dependencies, assumptions, and constraints that shape SRS Tool.\n\n## Functional requirements {#section-3}\n\nSpecify project management, authoring, traceability, validation, review, revision, import, export, and recovery behavior as verifiable requirements.\n\n## Quality requirements {#section-4}\n\nSpecify measurable usability, accessibility, reliability, portability, maintainability, performance, and language quality expectations for the local-first application.\n\n## Verification and traceability {#section-5}\n\nDefine the relationship between stakeholder needs, requirements, verification records, review decisions, waivers, and revision evidence.\n\n## Requirements\n\n### FR-001: Manage SRS projects {#fr-001}\n\n**Statement:** The system shall allow a user to create, edit, archive, delete, import, export, and open SRS projects with a title, scope, language, stakeholders, glossary, requirements, and revision history.\n\n- Internal ID: 26eddae9-14bb-45bd-9e59-417b3d1a1833\n- Type: functional\n- Priority: must\n- Status: approved\n- Source: Product decision DEC-001, Project management workflow\n- Rationale: Project lifecycle management is the entry point for all SRS authoring work and must preserve user control over local project data.\n- Verification: inspection\n- Verification records: VER-001\n- Related requirements: None\n- Acceptance criteria: Given a project title and language, the user can create the project, open it from the project manager, edit its context, export its JSON file, import the file, archive the project, and permanently delete it after confirmation.\n\n### FR-002: Author requirements {#fr-002}\n\n**Statement:** The system shall allow a user to create, edit, and delete requirements with a stable identifier, title, statement, type, priority, status, source, rationale, acceptance criteria, and verification method.\n\n- Internal ID: 65970a3e-8935-453d-8cac-c0914515f962\n- Type: functional\n- Priority: must\n- Status: approved\n- Source: SRS Tool product decision and stakeholder review record\n- Rationale: A complete requirement record is necessary for controlled SRS authoring.\n- Verification: test\n- Verification records: VER-002\n- Related requirements: None\n- Acceptance criteria: Given an open project, the user can create a requirement, edit every supported field, save the changes locally, and delete the requirement after confirmation.\n\n### FR-003: Assign typed identifiers {#fr-003}\n\n**Statement:** The system shall assign an independent human-readable identifier sequence for functional, quality, and constraint requirements.\n\n- Internal ID: 345c448d-5b3e-41e6-9393-f1fc932ceea3\n- Type: functional\n- Priority: must\n- Status: approved\n- Source: SRS Tool product decision and stakeholder review record\n- Rationale: Typed identifiers make requirement categories visible and prevent sequence collisions.\n- Verification: inspection\n- Verification records: VER-002\n- Related requirements: None\n- Acceptance criteria: The first functional, quality, and constraint requirements are identified as FR-001, QR-001, and CR-001, and changing a type updates the identifier prefix without changing the internal ID.\n\n### FR-004: Search and filter requirements {#fr-004}\n\n**Statement:** The system shall allow a user to search the requirement register and filter it by status, type, and verification state.\n\n- Internal ID: 34b5cb1e-4486-4d07-bd3a-e97dbfe67b74\n- Type: functional\n- Priority: should\n- Status: approved\n- Source: SRS Tool product decision and stakeholder review record\n- Rationale: A searchable register reduces review effort for projects with many requirements.\n- Verification: test\n- Verification records: VER-002\n- Related requirements: None\n- Acceptance criteria: The register shows only entries that match the search text and selected filters, and clearing the filters restores the complete list.\n\n### FR-005: Maintain stakeholder traceability {#fr-005}\n\n**Statement:** The system shall allow a user to link a requirement to one or more stakeholder needs and remove each link explicitly.\n\n- Internal ID: 86f12795-150c-4a69-aad1-7db5af9e0ea5\n- Type: functional\n- Priority: must\n- Status: approved\n- Source: SRS Tool product decision and stakeholder review record\n- Rationale: Traceability shows why a requirement exists and supports impact analysis.\n- Verification: test\n- Verification records: VER-002\n- Related requirements: None\n- Acceptance criteria: A requirement editor displays its selected needs, supports adding a need through the selection dialog, and removes a selected link without changing the need record.\n\n### FR-006: Maintain verification traceability {#fr-006}\n\n**Statement:** The system shall allow a user to link a requirement to one or more verification records and maintain the link in both directions.\n\n- Internal ID: fed51f82-a3aa-4e2a-b48c-9474d7bdc3b8\n- Type: functional\n- Priority: must\n- Status: approved\n- Source: SRS Tool product decision and stakeholder review record\n- Rationale: Bidirectional verification links prevent evidence from becoming disconnected from requirements.\n- Verification: test\n- Verification records: VER-003\n- Related requirements: FR-005\n- Acceptance criteria: Selecting a verification record from the requirement editor shows the relationship in the verification management screen, and removing it updates both records.\n\n### FR-007: Run validation findings {#fr-007}\n\n**Statement:** The system shall identify structural and writing findings for incomplete, inconsistent, or weak project content.\n\n- Internal ID: e40080b3-d8e7-4945-9ac7-9385a77bf016\n- Type: functional\n- Priority: must\n- Status: approved\n- Source: SRS Tool product decision and stakeholder review record\n- Rationale: Automated findings provide repeatable review support without silently rewriting author content.\n- Verification: test\n- Verification records: VER-003\n- Related requirements: None\n- Acceptance criteria: The application reports a finding with a rule identifier, severity, explanation, location, and suggested correction when a project violates a supported validation rule.\n\n### FR-008: Open validation quick fixes {#fr-008}\n\n**Statement:** The system shall provide an action that opens the affected requirement field from a validation finding.\n\n- Internal ID: c6097eb0-eb0b-4b0d-a6d6-3ddb64d1e0f6\n- Type: functional\n- Priority: must\n- Status: approved\n- Source: SRS Tool product decision and stakeholder review record\n- Rationale: Direct navigation reduces the time required to resolve validation issues.\n- Verification: test\n- Verification records: VER-003\n- Related requirements: FR-007\n- Acceptance criteria: Activating a finding quick fix opens the requirement editor and focuses the field named by the finding.\n\n### FR-009: Record human reviews {#fr-009}\n\n**Statement:** The system shall record review decisions with a reviewer, decision, rationale, and date.\n\n- Internal ID: 0a3cb316-6e4c-4a3f-874b-c245c12e87e5\n- Type: functional\n- Priority: must\n- Status: approved\n- Source: SRS Tool product decision and stakeholder review record\n- Rationale: Human review records provide accountable evidence beyond automated checks.\n- Verification: inspection\n- Verification records: VER-003\n- Related requirements: None\n- Acceptance criteria: A reviewer can add, edit, and delete a review decision, and the decision remains associated with the project after reload.\n\n### FR-010: Record rule waivers {#fr-010}\n\n**Statement:** The system shall allow an authorized reviewer to record a rationale for accepting a validation rule exception at a project location.\n\n- Internal ID: 74d20457-65f0-429e-b6f1-b8e6edf082e4\n- Type: functional\n- Priority: should\n- Status: approved\n- Source: SRS Tool product decision and stakeholder review record\n- Rationale: Explicit waivers prevent accepted exceptions from being mistaken for missing review work.\n- Verification: inspection\n- Verification records: VER-003\n- Related requirements: None\n- Acceptance criteria: A waived finding shows the waiver rationale and can be reviewed with the rule ID and location that it covers.\n\n### FR-011: Save revision snapshots {#fr-011}\n\n**Statement:** The system shall save an immutable revision snapshot containing the project content and deterministic Markdown at the time of saving.\n\n- Internal ID: 4ce405ae-ae89-44ac-adca-1fba0df05e74\n- Type: functional\n- Priority: must\n- Status: approved\n- Source: SRS Tool product decision and stakeholder review record\n- Rationale: Revision snapshots support recovery, review baselines, and reproducible exports.\n- Verification: test\n- Verification records: VER-004\n- Related requirements: None\n- Acceptance criteria: Saving a revision creates a dated snapshot, and later project edits do not change the stored snapshot Markdown.\n\n### FR-012: Export and import project files {#fr-012}\n\n**Statement:** The system shall export a complete project file and import that file into another browser session without losing identifiers or traceability links.\n\n- Internal ID: 88340d0d-ec17-4bbd-844c-480473200733\n- Type: functional\n- Priority: must\n- Status: approved\n- Source: SRS Tool product decision and stakeholder review record\n- Rationale: Portable project files provide backup and local-first recovery.\n- Verification: test\n- Verification records: VER-001\n- Related requirements: FR-011\n- Acceptance criteria: Exporting and importing a project preserves the project ID, requirements, stakeholder needs, verification records, revisions, and relationships.\n\n### FR-013: Export deterministic Markdown {#fr-013}\n\n**Statement:** The system shall export the complete project as deterministic UTF-8 Markdown for identical project snapshots.\n\n- Internal ID: 38b14edf-0d83-4c18-97a7-eaf129b9e879\n- Type: functional\n- Priority: must\n- Status: approved\n- Source: SRS Tool product decision and stakeholder review record\n- Rationale: Deterministic Markdown supports review, version control, and downstream document processing.\n- Verification: test\n- Verification records: VER-004\n- Related requirements: None\n- Acceptance criteria: Two Markdown exports from the same unchanged project have identical content and include project context, requirements, verification, review, and traceability information.\n\n### QR-001: Protect local authoring data {#qr-001}\n\n**Statement:** The application shall store project data in the local browser and shall not require a remote service for authoring, validation, import, or Markdown export.\n\n- Internal ID: 859ab8ce-66bf-4880-98fa-053c1313a483\n- Type: quality\n- Priority: must\n- Status: approved\n- Source: SRS Tool architecture decision ADR-001\n- Rationale: Local-first operation reduces deployment and data-sharing requirements.\n- Verification: inspection\n- Verification records: VER-005\n- Related requirements: None\n- Acceptance criteria: The core workflow creates, edits, validates, imports, and exports a project while the application has no API connection.\n\n### QR-002: Provide accessible authoring controls {#qr-002}\n\n**Statement:** The application shall provide labelled controls, keyboard navigation, visible focus, accessible status feedback, and contextual help for every authoring form.\n\n- Internal ID: 6f6ecd47-4061-40ad-9a98-16d4f3d034ba\n- Type: quality\n- Priority: must\n- Status: approved\n- Source: SRS Tool product decision and stakeholder review record\n- Rationale: Accessible controls are required for inclusive and reliable authoring.\n- Verification: inspection\n- Verification records: VER-005\n- Related requirements: None\n- Acceptance criteria: A keyboard-only user can navigate each form, identify every control, open field help in a modal, and reach validation quick fixes.\n\n### CR-001: Use Simplified Technical English {#cr-001}\n\n**Statement:** The application shall use clear, concise, and consistent technical language based on Simplified Technical English principles.\n\n- Internal ID: a76affa9-1abf-4539-b4dc-6946e84c602f\n- Type: constraint\n- Priority: must\n- Status: approved\n- Source: SRS Tool product decision and stakeholder review record\n- Rationale: Clear language reduces ambiguity for inexperienced requirements authors.\n- Verification: inspection\n- Verification records: VER-005\n- Related requirements: None\n- Acceptance criteria: User-facing labels, guidance, validation messages, and example content use short active sentences and consistent terms without claiming formal ASD-STE100 compliance.\n\n### CR-002: Support English and Brazilian Portuguese {#cr-002}\n\n**Statement:** The application shall provide English and Brazilian Portuguese interface languages and preserve each project language.\n\n- Internal ID: 1d9460f4-5476-43c1-b65d-33a1733f55dc\n- Type: constraint\n- Priority: must\n- Status: approved\n- Source: SRS Tool product decision and stakeholder review record\n- Rationale: Bilingual support makes the tool usable by its target authoring community.\n- Verification: inspection\n- Verification records: VER-005\n- Related requirements: None\n- Acceptance criteria: Changing the interface language updates labels and guidance, and a project reopened from the project manager retains its selected project language.\n\n## Traceability matrix\n\n| Requirement | Stakeholder needs | Verification |\n| --- | --- | --- |\n| [FR-001](#fr-001) | NEED-001 | inspection |\n| [FR-002](#fr-002) | NEED-001 | test |\n| [FR-003](#fr-003) | NEED-002 | inspection |\n| [FR-004](#fr-004) | NEED-003 | test |\n| [FR-005](#fr-005) | NEED-004 | test |\n| [FR-006](#fr-006) | NEED-005 | test |\n| [FR-007](#fr-007) | NEED-006 | test |\n| [FR-008](#fr-008) | NEED-007 | test |\n| [FR-009](#fr-009) | NEED-008 | inspection |\n| [FR-010](#fr-010) | NEED-001 | inspection |\n| [FR-011](#fr-011) | NEED-002 | test |\n| [FR-012](#fr-012) | NEED-003 | test |\n| [FR-013](#fr-013) | NEED-004 | test |\n| [QR-001](#qr-001) | NEED-006 | inspection |\n| [QR-002](#qr-002) | NEED-007 | inspection |\n| [CR-001](#cr-001) | NEED-008 | inspection |\n| [CR-002](#cr-002) | NEED-008 | inspection |\n\n## Verification records\n\n| ID | Title | Method | Status | Evidence |\n| --- | --- | --- | --- | --- |\n| VER-001 | Project lifecycle acceptance test | test | passed | UI walkthrough of create, open, edit, archive, export, import, and delete flows completed in the local browser. |\n| VER-002 | Requirement authoring acceptance test | test | passed | UI walkthrough confirmed requirement creation, field editing, type-specific IDs, relationship selection, and confirmed deletion. |\n| VER-003 | Validation and review inspection | inspection | passed | Traceability view reported no unresolved findings after review and the project contains accepted review decisions. |\n| VER-004 | Revision and Markdown export test | test | passed | Revision 1 saved a deterministic Markdown snapshot containing project context, requirements, traceability, verification, and review decisions. |\n| VER-005 | Quality and language inspection | inspection | passed | Inspection confirmed local-first operation, bilingual interface support, contextual form help, accessible controls, and Simplified Technical English guidance. |\n\n## Review decisions\n\n- accepted: Project — The project context, traceability inputs, typed requirements, verification records, and validation results provide a coherent baseline for implementation and review. (Reviewer: Requirements review board; Date: 2026-12-13T22:19:48.351Z)\n- accepted: FR-001 — Project lifecycle behavior has explicit acceptance criteria and inspection evidence. The requirement is approved for the example baseline. (Reviewer: Quality assurance lead; Date: 2026-12-13T22:20:43.615Z)\n',
    },
    {
      id: 'revision-2026-12-13T22:30:15.425Z',
      createdAt: '2026-12-13T22:30:15.425Z',
      label: 'Revision 3',
      markdown:
        '# SRS Tool — Product Requirements Specification\n\n## Scope {#scope}\n\nSRS Tool is a local-first web application for authoring, reviewing, tracing, and exporting structured software requirements specifications. It supports project context, stakeholder needs, typed requirements, verification records, validation findings, reviews, waivers, revisions, JSON project backup, and deterministic Markdown export. The product targets engineers and reviewers who need a clear and recoverable requirements workflow without a hosted backend. PDF and DOCX conversion through Pandoc is optional and outside the static frontend boundary.\n\n## Stakeholders\n\n- Requirements engineer\n- Software reviewer\n- Project stakeholder\n- Product owner\n- Quality assurance engineer\n- Application maintainer\n- Accessibility reviewer\n- Open-source maintainer\n\n## Glossary\n\n- SRS — Software Requirements Specification\n- Requirement — A verifiable statement of a capability, constraint, or quality property\n- Traceability — A recorded link between a need, requirement, and verification record\n- Finding — A validation result that identifies a possible issue or missing property\n- Revision — An immutable snapshot of the project at a point in time\n- FR — Functional requirement\n- QR — Quality requirement\n- CR — Constraint requirement\n- Verification record — Evidence or a planned activity used to verify requirements\n- Local-first — A workflow that remains useful without a remote service\n\n## Stakeholder needs\n\n| ID | Need | Source |\n| --- | --- | --- |\n| NEED-001 | A requirements engineer needs one local workspace to author and maintain a complete SRS with stable identifiers. | Product discovery workshop |\n| NEED-002 | A reviewer needs clear validation findings that point to the field and action required. | Review workflow interview |\n| NEED-003 | A project stakeholder needs evidence that product needs map to approved requirements. | Traceability workshop |\n| NEED-004 | A quality assurance engineer needs verifiable acceptance criteria and recorded verification methods. | Quality planning workshop |\n| NEED-005 | An application maintainer needs a recoverable project file and immutable revision history. | Operations planning session |\n| NEED-006 | An open-source maintainer needs the tool to run locally without a hosted service or account. | Repository architecture decision |\n| NEED-007 | An accessibility reviewer needs keyboard-accessible controls, labels, focus states, and clear errors. | Accessibility review plan |\n| NEED-008 | A product owner needs concise exports that communicate scope, decisions, and requirement coverage. | Product governance review |\n\n## Introduction {#section-1}\n\nDefine the purpose, scope, audience, terminology, document conventions, and references for this Software Requirements Specification.\n\n## System context and stakeholders {#section-2}\n\nDescribe the users, stakeholder responsibilities, operating context, deployment boundary, external dependencies, assumptions, and constraints that shape SRS Tool.\n\n## Functional requirements {#section-3}\n\nSpecify project management, authoring, traceability, validation, review, revision, import, export, and recovery behavior as verifiable requirements.\n\n## Quality requirements {#section-4}\n\nSpecify measurable usability, accessibility, reliability, portability, maintainability, performance, and language quality expectations for the local-first application.\n\n## Verification and traceability {#section-5}\n\nDefine the relationship between stakeholder needs, requirements, verification records, review decisions, waivers, and revision evidence.\n\n## Requirements\n\n### FR-001: Manage SRS projects {#fr-001}\n\n**Statement:** The system shall allow a user to create, edit, archive, delete, import, export, and open SRS projects with a title, scope, language, stakeholders, glossary, requirements, and revision history.\n\n- Internal ID: 26eddae9-14bb-45bd-9e59-417b3d1a1833\n- Type: functional\n- Priority: must\n- Status: approved\n- Source: Product decision DEC-001, Project management workflow\n- Rationale: Project lifecycle management is the entry point for all SRS authoring work and must preserve user control over local project data.\n- Verification: inspection\n- Verification records: VER-001\n- Related requirements: None\n- Acceptance criteria: Given a project title and language, the user can create the project, open it from the project manager, edit its context, export its JSON file, import the file, archive the project, and permanently delete it after confirmation.\n\n### FR-002: Author requirements {#fr-002}\n\n**Statement:** The system shall allow a user to create, edit, and delete requirements with a stable identifier, title, statement, type, priority, status, source, rationale, acceptance criteria, and verification method.\n\n- Internal ID: 65970a3e-8935-453d-8cac-c0914515f962\n- Type: functional\n- Priority: must\n- Status: approved\n- Source: SRS Tool product decision and stakeholder review record\n- Rationale: A complete requirement record is necessary for controlled SRS authoring.\n- Verification: test\n- Verification records: VER-002\n- Related requirements: None\n- Acceptance criteria: Given an open project, the user can create a requirement, edit every supported field, save the changes locally, and delete the requirement after confirmation.\n\n### FR-003: Assign typed identifiers {#fr-003}\n\n**Statement:** The system shall assign an independent human-readable identifier sequence for functional, quality, and constraint requirements.\n\n- Internal ID: 345c448d-5b3e-41e6-9393-f1fc932ceea3\n- Type: functional\n- Priority: must\n- Status: approved\n- Source: SRS Tool product decision and stakeholder review record\n- Rationale: Typed identifiers make requirement categories visible and prevent sequence collisions.\n- Verification: inspection\n- Verification records: VER-002\n- Related requirements: None\n- Acceptance criteria: The first functional, quality, and constraint requirements are identified as FR-001, QR-001, and CR-001, and changing a type updates the identifier prefix without changing the internal ID.\n\n### FR-004: Search and filter requirements {#fr-004}\n\n**Statement:** The system shall allow a user to search the requirement register and filter it by status, type, and verification state.\n\n- Internal ID: 34b5cb1e-4486-4d07-bd3a-e97dbfe67b74\n- Type: functional\n- Priority: should\n- Status: approved\n- Source: SRS Tool product decision and stakeholder review record\n- Rationale: A searchable register reduces review effort for projects with many requirements.\n- Verification: test\n- Verification records: VER-002\n- Related requirements: None\n- Acceptance criteria: The register shows only entries that match the search text and selected filters, and clearing the filters restores the complete list.\n\n### FR-005: Maintain stakeholder traceability {#fr-005}\n\n**Statement:** The system shall allow a user to link a requirement to one or more stakeholder needs and remove each link explicitly.\n\n- Internal ID: 86f12795-150c-4a69-aad1-7db5af9e0ea5\n- Type: functional\n- Priority: must\n- Status: approved\n- Source: SRS Tool product decision and stakeholder review record\n- Rationale: Traceability shows why a requirement exists and supports impact analysis.\n- Verification: test\n- Verification records: VER-002\n- Related requirements: None\n- Acceptance criteria: A requirement editor displays its selected needs, supports adding a need through the selection dialog, and removes a selected link without changing the need record.\n\n### FR-006: Maintain verification traceability {#fr-006}\n\n**Statement:** The system shall allow a user to link a requirement to one or more verification records and maintain the link in both directions.\n\n- Internal ID: fed51f82-a3aa-4e2a-b48c-9474d7bdc3b8\n- Type: functional\n- Priority: must\n- Status: approved\n- Source: SRS Tool product decision and stakeholder review record\n- Rationale: Bidirectional verification links prevent evidence from becoming disconnected from requirements.\n- Verification: test\n- Verification records: VER-003\n- Related requirements: FR-005\n- Acceptance criteria: Selecting a verification record from the requirement editor shows the relationship in the verification management screen, and removing it updates both records.\n\n### FR-007: Run validation findings {#fr-007}\n\n**Statement:** The system shall identify structural and writing findings for incomplete, inconsistent, or weak project content.\n\n- Internal ID: e40080b3-d8e7-4945-9ac7-9385a77bf016\n- Type: functional\n- Priority: must\n- Status: approved\n- Source: SRS Tool product decision and stakeholder review record\n- Rationale: Automated findings provide repeatable review support without silently rewriting author content.\n- Verification: test\n- Verification records: VER-003\n- Related requirements: None\n- Acceptance criteria: The application reports a finding with a rule identifier, severity, explanation, location, and suggested correction when a project violates a supported validation rule.\n\n### FR-008: Open validation quick fixes {#fr-008}\n\n**Statement:** The system shall provide an action that opens the affected requirement field from a validation finding.\n\n- Internal ID: c6097eb0-eb0b-4b0d-a6d6-3ddb64d1e0f6\n- Type: functional\n- Priority: must\n- Status: approved\n- Source: SRS Tool product decision and stakeholder review record\n- Rationale: Direct navigation reduces the time required to resolve validation issues.\n- Verification: test\n- Verification records: VER-003\n- Related requirements: FR-007\n- Acceptance criteria: Activating a finding quick fix opens the requirement editor and focuses the field named by the finding.\n\n### FR-009: Record human reviews {#fr-009}\n\n**Statement:** The system shall record review decisions with a reviewer, decision, rationale, and date.\n\n- Internal ID: 0a3cb316-6e4c-4a3f-874b-c245c12e87e5\n- Type: functional\n- Priority: must\n- Status: approved\n- Source: SRS Tool product decision and stakeholder review record\n- Rationale: Human review records provide accountable evidence beyond automated checks.\n- Verification: inspection\n- Verification records: VER-003\n- Related requirements: None\n- Acceptance criteria: A reviewer can add, edit, and delete a review decision, and the decision remains associated with the project after reload.\n\n### FR-010: Record rule waivers {#fr-010}\n\n**Statement:** The system shall allow an authorized reviewer to record a rationale for accepting a validation rule exception at a project location.\n\n- Internal ID: 74d20457-65f0-429e-b6f1-b8e6edf082e4\n- Type: functional\n- Priority: should\n- Status: approved\n- Source: SRS Tool product decision and stakeholder review record\n- Rationale: Explicit waivers prevent accepted exceptions from being mistaken for missing review work.\n- Verification: inspection\n- Verification records: VER-003\n- Related requirements: None\n- Acceptance criteria: A waived finding shows the waiver rationale and can be reviewed with the rule ID and location that it covers.\n\n### FR-011: Save revision snapshots {#fr-011}\n\n**Statement:** The system shall save an immutable revision snapshot containing the project content and deterministic Markdown at the time of saving.\n\n- Internal ID: 4ce405ae-ae89-44ac-adca-1fba0df05e74\n- Type: functional\n- Priority: must\n- Status: approved\n- Source: SRS Tool product decision and stakeholder review record\n- Rationale: Revision snapshots support recovery, review baselines, and reproducible exports.\n- Verification: test\n- Verification records: VER-004\n- Related requirements: None\n- Acceptance criteria: Saving a revision creates a dated snapshot, and later project edits do not change the stored snapshot Markdown.\n\n### FR-012: Export and import project files {#fr-012}\n\n**Statement:** The system shall export a complete project file and import that file into another browser session without losing identifiers or traceability links.\n\n- Internal ID: 88340d0d-ec17-4bbd-844c-480473200733\n- Type: functional\n- Priority: must\n- Status: approved\n- Source: SRS Tool product decision and stakeholder review record\n- Rationale: Portable project files provide backup and local-first recovery.\n- Verification: test\n- Verification records: VER-001\n- Related requirements: FR-011\n- Acceptance criteria: Exporting and importing a project preserves the project ID, requirements, stakeholder needs, verification records, revisions, and relationships.\n\n### FR-013: Export deterministic Markdown {#fr-013}\n\n**Statement:** The system shall export the complete project as deterministic UTF-8 Markdown for identical project snapshots.\n\n- Internal ID: 38b14edf-0d83-4c18-97a7-eaf129b9e879\n- Type: functional\n- Priority: must\n- Status: approved\n- Source: SRS Tool product decision and stakeholder review record\n- Rationale: Deterministic Markdown supports review, version control, and downstream document processing.\n- Verification: test\n- Verification records: VER-004\n- Related requirements: None\n- Acceptance criteria: Two Markdown exports from the same unchanged project have identical content and include project context, requirements, verification, review, and traceability information.\n\n### QR-001: Protect local authoring data {#qr-001}\n\n**Statement:** The application shall store project data in the local browser and shall not require a remote service for authoring, validation, import, or Markdown export.\n\n- Internal ID: 859ab8ce-66bf-4880-98fa-053c1313a483\n- Type: quality\n- Priority: must\n- Status: approved\n- Source: SRS Tool architecture decision ADR-001\n- Rationale: Local-first operation reduces deployment and data-sharing requirements.\n- Verification: inspection\n- Verification records: VER-005\n- Related requirements: None\n- Acceptance criteria: The core workflow creates, edits, validates, imports, and exports a project while the application has no API connection.\n\n### QR-002: Provide accessible authoring controls {#qr-002}\n\n**Statement:** The application shall provide labelled controls, keyboard navigation, visible focus, accessible status feedback, and contextual help for every authoring form.\n\n- Internal ID: 6f6ecd47-4061-40ad-9a98-16d4f3d034ba\n- Type: quality\n- Priority: must\n- Status: approved\n- Source: SRS Tool product decision and stakeholder review record\n- Rationale: Accessible controls are required for inclusive and reliable authoring.\n- Verification: inspection\n- Verification records: VER-005\n- Related requirements: None\n- Acceptance criteria: A keyboard-only user can navigate each form, identify every control, open field help in a modal, and reach validation quick fixes.\n\n### CR-001: Use Simplified Technical English {#cr-001}\n\n**Statement:** The application shall use clear, concise, and consistent technical language based on Simplified Technical English principles.\n\n- Internal ID: a76affa9-1abf-4539-b4dc-6946e84c602f\n- Type: constraint\n- Priority: must\n- Status: approved\n- Source: SRS Tool product decision and stakeholder review record\n- Rationale: Clear language reduces ambiguity for inexperienced requirements authors.\n- Verification: inspection\n- Verification records: VER-005\n- Related requirements: None\n- Acceptance criteria: User-facing labels, guidance, validation messages, and example content use short active sentences and consistent terms without claiming formal ASD-STE100 compliance.\n\n### CR-002: Support English and Brazilian Portuguese {#cr-002}\n\n**Statement:** The application shall provide English and Brazilian Portuguese interface languages and preserve each project language.\n\n- Internal ID: 1d9460f4-5476-43c1-b65d-33a1733f55dc\n- Type: constraint\n- Priority: must\n- Status: approved\n- Source: SRS Tool product decision and stakeholder review record\n- Rationale: Bilingual support makes the tool usable by its target authoring community.\n- Verification: inspection\n- Verification records: VER-005\n- Related requirements: None\n- Acceptance criteria: Changing the interface language updates labels and guidance, and a project reopened from the project manager retains its selected project language.\n\n## Traceability matrix\n\n| Requirement | Stakeholder needs | Verification |\n| --- | --- | --- |\n| [FR-001](#fr-001) | NEED-001 | inspection |\n| [FR-002](#fr-002) | NEED-001 | test |\n| [FR-003](#fr-003) | NEED-002 | inspection |\n| [FR-004](#fr-004) | NEED-003 | test |\n| [FR-005](#fr-005) | NEED-004 | test |\n| [FR-006](#fr-006) | NEED-005 | test |\n| [FR-007](#fr-007) | NEED-006 | test |\n| [FR-008](#fr-008) | NEED-007 | test |\n| [FR-009](#fr-009) | NEED-008 | inspection |\n| [FR-010](#fr-010) | NEED-001 | inspection |\n| [FR-011](#fr-011) | NEED-002 | test |\n| [FR-012](#fr-012) | NEED-003 | test |\n| [FR-013](#fr-013) | NEED-004 | test |\n| [QR-001](#qr-001) | NEED-006 | inspection |\n| [QR-002](#qr-002) | NEED-007 | inspection |\n| [CR-001](#cr-001) | NEED-008 | inspection |\n| [CR-002](#cr-002) | NEED-008 | inspection |\n\n## Verification records\n\n| ID | Title | Method | Status | Evidence |\n| --- | --- | --- | --- | --- |\n| VER-001 | Project lifecycle acceptance test | test | passed | UI walkthrough of create, open, edit, archive, export, import, and delete flows completed in the local browser. |\n| VER-002 | Requirement authoring acceptance test | test | passed | UI walkthrough confirmed requirement creation, field editing, type-specific IDs, relationship selection, and confirmed deletion. |\n| VER-003 | Validation and review inspection | inspection | passed | Traceability view reported no unresolved findings after review and the project contains accepted review decisions. |\n| VER-004 | Revision and Markdown export test | test | passed | Revision 1 saved a deterministic Markdown snapshot containing project context, requirements, traceability, verification, and review decisions. |\n| VER-005 | Quality and language inspection | inspection | passed | Inspection confirmed local-first operation, bilingual interface support, contextual form help, accessible controls, and Simplified Technical English guidance. |\n\n## Review decisions\n\n- accepted: Project — The project context, traceability inputs, typed requirements, verification records, and validation results provide a coherent baseline for implementation and review. (Reviewer: Requirements review board; Date: 2026-12-13T22:19:48.351Z)\n- accepted: FR-001 — Project lifecycle behavior has explicit acceptance criteria and inspection evidence. The requirement is approved for the example baseline. (Reviewer: Quality assurance lead; Date: 2026-12-13T22:20:43.615Z)\n',
    },
  ],
  sections: [
    {
      id: 'section-1',
      title: 'Introduction',
      description:
        'Define the purpose, scope, audience, terminology, document conventions, and references for this Software Requirements Specification.',
      order: 1,
    },
    {
      id: 'section-2',
      title: 'System context and stakeholders',
      description:
        'Describe the users, stakeholder responsibilities, operating context, deployment boundary, external dependencies, assumptions, and constraints that shape SRS Tool.',
      order: 2,
    },
    {
      id: 'section-3',
      title: 'Functional requirements',
      description:
        'Specify project management, authoring, traceability, validation, review, revision, import, export, and recovery behavior as verifiable requirements.',
      order: 3,
    },
    {
      id: 'section-4',
      title: 'Quality requirements',
      description:
        'Specify measurable usability, accessibility, reliability, portability, maintainability, performance, and language quality expectations for the local-first application.',
      order: 4,
    },
    {
      id: 'section-5',
      title: 'Verification and traceability',
      description:
        'Define the relationship between stakeholder needs, requirements, verification records, review decisions, waivers, and revision evidence.',
      order: 5,
    },
  ],
} satisfies Project;
