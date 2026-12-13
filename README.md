# SRS authoring tool

Local-first web application for structured software requirements specifications.

## Development

Install the locked workspace dependencies with `pnpm install`.

Run the web editor with `pnpm dev` or the local API with `pnpm api:dev`.
The API binds to `127.0.0.1` and uses `SRS_DATA_FILE` for local persistence.

Run verification with `pnpm test`, `pnpm check`, and `pnpm build`.

Use `docker compose up -d postgres` to start the loopback-only PostgreSQL service. Do not expose the initial deployment publicly without authentication and authorization.

The application supports project context, ordered sections, stakeholder needs, requirements, verification records, validation findings, traceability, review decisions, waivers, revisions, deterministic Markdown export, and server-side PDF/DOCX conversion through Pandoc. It includes a populated SRS Authoring Tool example project and supports English and Brazilian Portuguese interface languages.

Automated findings are decision support. They do not prove standards conformance. Collaboration, authentication, multi-tenant hosting, AI authoring, and formal certification are out of scope.
