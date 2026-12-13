# Implementation plan

## Current milestone: local authoring and API vertical slice

Acceptance criteria:

- The repository has a project-local Git boundary.
- The workspace uses strict TypeScript and pnpm workspaces.
- A web application renders and edits a local project without a backend.
- Domain code remains independent of React and infrastructure.
- Project context, sections, stakeholder needs, requirements, validation findings, traceability, Markdown export and revision snapshots are available.
- Verification records, relationship-cycle findings, versioned rule metadata, human review decisions, rule waivers, archive state and local API CRUD are available.
- Deterministic domain tests, strict type checks and a production web build are available.
- The API has atomic file-backed persistence, Prisma schema/migration artifacts, and Pandoc PDF/DOCX conversion through fixed argument arrays.
- The API surface has an OpenAPI contract and rejects structurally invalid or deterministic-error project replacements.
- The web editor includes a populated example project and persisted English/Brazilian Portuguese interface selection.
- New projects can use a blank or example template and store an English or Brazilian Portuguese project language.
- Project management supports confirmed permanent deletion.
- The web entry flow starts with project management, and project lifecycle persistence is isolated in a feature module.
- The requirement view uses a searchable, filterable register with explicit selection and beginner-oriented authoring help.
- The web editor keeps requirement management in a feature module instead of the application entry point.
- The web application shell composes feature screens and does not contain screen implementation details.
- Main feature screens use shared page-header and action-button components.
- The web interface uses Lucide icons for navigation, help controls, and register affordances instead of text glyphs.
- The frontend builds as a static site for GitHub Pages without requiring the API.
- The API is documented as an optional adapter for server-side PDF/DOCX conversion.
- The example project template is sourced from a complete project exported through the web application.
- The web visual system uses shared semantic color, spacing, focus, and surface tokens.
- User-facing status labels, fallback text, and accessibility labels use the localization catalog.
- Validation finding suggestions use the localization catalog in traceability and export review views.
- The web entry point only bootstraps React, localization and the application component.
- Application state commands and workspace rendering are separated into the app controller and app shell.
- Requirement identifiers use independent `FR`, `QR`, and `CR` sequences for functional, quality, and constraint requirements.
- Changing a requirement type assigns the matching identifier prefix and updates traceability references.
- Requirement editing supports confirmed deletion with traceability cleanup.
- All entry editors support confirmed deletion; need and verification deletion also cleans related requirement links.
- Requirement forms provide contextual help controls for each input.
- Every authoring form provides a reusable help button that opens a modal with field guidance, tips, and examples.
- Entry-based authoring screens separate registers from entry editors for needs, sections, reviews, waivers, and verification records.
- Verification editors allow users to select the requirements covered by each verification record.
- Requirement relationship fields use selected-item lists with explicit add, remove, and multi-selection actions.
- Relationship add actions open modal dialogs instead of expanding inline panels.
- Validation findings provide actions that open the affected requirement field.
- The example project includes the form-help, Simplified Technical English, and validation quick-fix requirements.
- Local PostgreSQL configuration is documented as a loopback-only Compose service.

Risks:

- The execution environment provides a read-only `.git` mount. The bootstrap uses `.project-git` as a self-contained bare repository until that mount is removed.
- Dependency installation was not assumed during file creation. Verification must run after pnpm is available.

Completed cycles:

1. Added the pure domain model for projects, sections, stakeholder needs, requirements, validation and revisions.
2. Added the browser editor with local persistence, accessible labelled forms, traceability review and Markdown download.
3. Added versioned validation rules, verification records, review decisions, waivers, relationship-cycle detection, project archive state, a local CRUD API, Prisma migration artifacts and Pandoc conversion.
4. Added the requirement register, explicit editor selection, authoring help and bilingual interface content.
5. Extracted the requirement register and editor into the requirements feature boundary.
6. Extracted the localization provider and workspace screens into shared and feature modules.
7. Reduced the web entry point to a bootstrap and moved application orchestration into the app layer.
8. Separated application state coordination from workspace rendering.
9. Standardized type-specific requirement identifiers and updated the example project constraint identifier.
10. Added confirmed requirement deletion with cleanup of related links, review assignments and waivers.
11. Added contextual form help and traceability quick-fix navigation.
12. Added export review findings before Markdown download.
13. Corrected requirement type changes and added the revised requirements to the example project.
14. Added reusable modal help to project, overview, requirement, review, and traceability forms.
15. Separated non-requirement entry lists from their editors across overview, review, and traceability screens.
16. Expanded bilingual form guidance and changed the help modal action to a concise Close label.
17. Added project deletion, template-based project creation, and persisted project language selection.
18. Added requirement selection to verification record management with bidirectional traceability updates.
19. Replaced requirement relationship multi-select controls with explicit list and add-picker interactions.
20. Added confirmed deletion and relationship cleanup to non-requirement entry editors.
21. Moved relationship add pickers into modal dialogs and corrected list guidance spacing.
22. Added Lucide icons for consistent navigation, help, and register controls.
23. Made the frontend the default runtime and added a static GitHub Pages deployment workflow.
24. Authored and exported a complete SRS for SRS Tool through the web UI and replaced the generated example with that project template.

Next milestones:

1. Connect the API to Prisma/PostgreSQL through application interfaces and add transaction/integrity tests.
2. Add API contracts/OpenAPI, browser end-to-end tests, backup/restore procedures and security review.
3. Pin and containerize Pandoc with a documented PDF engine for reproducible operations.

Known verification constraint:

- `pnpm` is not installed in the current execution environment. Equivalent workspace binaries were used where available.
