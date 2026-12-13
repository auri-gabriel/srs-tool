# Implementation plan

## Current milestone: local authoring vertical slice

Acceptance criteria:

- The repository has a project-local Git boundary.
- The workspace uses strict TypeScript and pnpm workspaces.
- A web application renders and edits a local project without a backend.
- Domain code remains independent of React and infrastructure.
- Project context, sections, stakeholder needs, requirements, validation findings, traceability, Markdown export and revision snapshots are available.
- Deterministic domain tests, strict type checks and a production web build are available.
- Local PostgreSQL configuration is documented as a loopback-only Compose service.

Risks:

- The execution environment provides a read-only `.git` mount. The bootstrap uses `.project-git` as a self-contained bare repository until that mount is removed.
- Dependency installation was not assumed during file creation. Verification must run after pnpm is available.

Completed cycles:

1. Added the pure domain model for projects, sections, stakeholder needs, requirements, validation and revisions.
2. Added the browser editor with local persistence, accessible labelled forms, traceability review and Markdown download.

Next milestones:

1. Add the API, Prisma schema, migrations, and project CRUD for durable multi-process storage.
2. Add human review decisions, rule waivers, relationship-cycle checks and richer section editing.
3. Add isolated Pandoc conversion for PDF and DOCX with operational failure reporting.
4. Add browser end-to-end tests, backup/restore documentation and security review.

Known verification constraint:

- `pnpm` is not installed in the current execution environment. Equivalent workspace binaries were used where available.
