# Proposed architecture

Use a TypeScript modular monolith with pnpm workspaces: apps/web (React and Vite), apps/api (dependency-free local HTTP adapter), packages/domain (pure TypeScript), and the Prisma migration boundary under apps/api/prisma. PostgreSQL and Prisma provide the durable persistence target. The current API uses an atomic JSON file store so local development does not require a running database. Add shared contracts before exposing the API beyond loopback. Use REST and OpenAPI when the public boundary is introduced. Avoid duplicating schema definitions where feasible.

The web application uses feature-based boundaries. `features/projects` owns project listing, creation, archive state, local persistence, and project selection. `features/editor` owns authoring state transformations. The application shell owns language preference and navigation. React components must call feature/application functions and must not contain persistence or domain rules.

Domain modules: projects, specifications, requirements, traceability, validation, revisions, exports. Domain code must not import infrastructure or UI code. Model validation findings separately from requirements. Persist rule versions and review decisions with revision context. Use transactions for snapshot creation and integrity constraints for IDs and links.

Pandoc runs server-side through a restricted conversion adapter. Invoke via argument arrays without a shell. Use isolated temporary directories, a timeout, fixed format arguments and cleanup. Reject arbitrary filters and user-supplied flags. Pin the Pandoc/PDF engine in the deployment image before public deployment. Test conversion failure paths. Keep Markdown export usable when conversion is unavailable.

Use Docker Compose for local development. Provide .env.example, health checks, migrations and setup commands. Bind local-only deployment to loopback by default. Public deployment requires a separate security design. Document significant choices in docs/adr/.
