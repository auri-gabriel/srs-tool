# Implementation plan

## Current milestone: workspace and vertical slice

Acceptance criteria:

- The repository has a project-local Git boundary.
- The workspace uses strict TypeScript and pnpm workspaces.
- A web application renders a local project draft without a backend.
- Domain code remains independent of React and infrastructure.
- A deterministic domain test and type checks are available.
- Local PostgreSQL configuration is documented as a loopback-only Compose service.

Risks:

- The execution environment provides a read-only `.git` mount. The bootstrap uses `.project-git` as a self-contained bare repository until that mount is removed.
- Dependency installation was not assumed during file creation. Verification must run after pnpm is available.

Next milestones:

1. Add the API, Prisma schema, migrations, and project CRUD.
2. Add the editor, requirement forms, navigation, and accessibility tests.
3. Add validation, review, traceability, and revision snapshots.
4. Add deterministic Markdown export and isolated Pandoc conversion.
