# ADR-001: Local-first persistence and deterministic export

## Status

Accepted for the initial release.

## Context

The first deployment is single-user and local. It must remain useful without a running database or conversion service. The product also requires reproducible Markdown and revision snapshots.

## Decision

Keep the browser editor independent of the API and persist its current project in browser storage. Provide a loopback-only API with atomic JSON file persistence for local multi-process use. Keep the domain model responsible for deterministic Markdown serialization and revision snapshots. Keep PDF and DOCX conversion behind a server-side adapter that passes fixed arguments to Pandoc.

## Consequences

The local vertical slice has low setup cost and survives browser restarts. Browser storage is not a substitute for authenticated durable storage or backup. PostgreSQL and Prisma remain the durable deployment boundary. Binary conversion depends on the installed Pandoc toolchain, while Markdown export remains available when conversion fails.
