# Proposed architecture

Use a TypeScript modular monolith with pnpm workspaces: apps/web (React, Vite, Material UI), apps/api (NestJS), packages/domain (pure TypeScript), packages/contracts (Zod schemas and API DTO contracts), packages/export (Markdown serialization). PostgreSQL and Prisma provide persistence behind application interfaces. Use REST and OpenAPI. Use Unified/Remark for Markdown processing. Prefer Vitest for pure packages and frontend, Jest for NestJS if appropriate, Playwright for end-to-end tests. Avoid duplicating schema definitions where feasible.

Domain modules: projects, specifications, requirements, traceability, validation, revisions, exports. Domain code must not import infrastructure or UI code. Model validation findings separately from requirements. Persist rule versions and review decisions with revision context. Use transactions for snapshot creation and integrity constraints for IDs and links.

Pandoc runs server-side in a restricted worker/container with a pinned version and a documented PDF engine (for example XeLaTeX). Invoke via argument arrays without a shell. Use fixed trusted templates, isolated temporary directories, no network, resource and time limits, restricted filesystem access, and cleanup. Reject arbitrary filters, raw TeX/HTML and unsafe resource references. Never pass user-supplied flags. Test conversion failure paths. Keep Markdown export usable when conversion is unavailable.

Use Docker Compose for local development. Provide .env.example, health checks, migrations and setup commands. Bind local-only deployment to loopback by default. Public deployment requires a separate security design. Document significant choices in docs/adr/.
