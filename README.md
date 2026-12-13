# SRS Tool

Local-first web application for structured software requirements specifications.

The primary application is a static frontend. It stores projects in the browser,
supports project JSON import and export, validates documents locally, and exports
deterministic Markdown without a server. The optional API provides server-side
PDF and DOCX conversion through Pandoc for deployments that need those formats.

## Development

Install the locked workspace dependencies with `pnpm install`.

Run the web editor with `pnpm dev`. Run the optional local API with `pnpm api:dev`
only when server-side PDF or DOCX conversion is required.
The optional API binds to `127.0.0.1` and uses `SRS_DATA_FILE` for its local
persistence store. The web editor does not require the API.

Run verification with `pnpm test`, `pnpm check`, and `pnpm build`.

Use `docker compose up -d postgres` only for API development. Do not expose the
optional API publicly without authentication and authorization.

## GitHub Pages

The repository includes a GitHub Actions workflow that builds and deploys
`apps/web` as a static site. Enable GitHub Pages with the `GitHub Actions` source
in the repository settings, then push to `main`. No API, database, or server
configuration is required for the hosted frontend.

The application supports project context, ordered sections, stakeholder needs, requirements, verification records, validation findings, traceability, review decisions, waivers, revisions, deterministic Markdown export, and server-side PDF/DOCX conversion through Pandoc. It includes a populated SRS Tool example project and supports English and Brazilian Portuguese interface languages.

Automated findings are decision support. They do not prove standards conformance. Collaboration, authentication, multi-tenant hosting, AI authoring, and formal certification are out of scope.
