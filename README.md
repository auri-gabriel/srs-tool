# SRS Tool

Local-first SRS authoring application for writing, reviewing, tracing, and
exporting structured software requirements specifications.

The hosted application is a static frontend. It does not require an account,
database, or server.

## Features

- Create blank projects or start with a complete example project.
- Author project context, sections, stakeholder needs, and requirements.
- Use separate FR, QR, and CR requirement identifiers.
- Link requirements to needs, related requirements, and verification records.
- Review validation findings and open the affected field with a quick fix.
- Record reviews, waivers, revisions, and verification evidence.
- Import and export complete project files as JSON.
- Export deterministic Markdown from the browser.
- Use English or Brazilian Portuguese.
- Persist projects locally in the browser.

## Hosted application

Open the [SRS Tool on GitHub Pages](https://auri-gabriel.github.io/srs-tool/).

Each browser has its own local project store. Use **Export file** to create a
backup or move a project to another browser. Use **Import project file** to
restore it.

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

The web application is available at `http://localhost:5173` after `pnpm dev`.

Use `docker compose up -d postgres` only for API development. Do not expose the
optional API publicly without authentication and authorization.

## GitHub Pages

The repository includes a GitHub Actions workflow at
`.github/workflows/deploy-pages.yml`. It builds and deploys `apps/web` as a
static site when changes reach `main`.

To enable deployment for a fork:

1. Open **Settings > Pages** in the repository.
2. Set **Source** to **GitHub Actions**.
3. Push to `main` or run the **Deploy SRS Tool to GitHub Pages** workflow.

No API, database, or server configuration is required for the hosted frontend.

## Optional API

The API is not required by the web application. It is a local adapter for
server-side PDF and DOCX conversion through Pandoc and for future durable
persistence work. Start it only when those capabilities are needed:

```sh
pnpm api:dev
```

The API binds to `127.0.0.1` by default. Do not expose it publicly without an
authentication and authorization design.

## Project structure

- `apps/web` — React and Vite static frontend.
- `apps/api` — optional local HTTP adapter.
- `packages/domain` — framework-independent project, requirement, validation,
  revision, and Markdown export logic.
- `docs` — product, architecture, standards, and implementation records.

Automated findings are decision support. They do not prove standards conformance. Collaboration, authentication, multi-tenant hosting, AI authoring, and formal certification are out of scope.
