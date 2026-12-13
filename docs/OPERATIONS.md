# Local operations

The initial deployment is local-only. The web editor stores one project in browser storage. The API stores projects in the file named by `SRS_DATA_FILE`.

## Back up the local API store

Stop writes to the API, then copy the file to a protected backup location:

```sh
cp .data/projects.json backups/projects-$(date +%Y%m%d-%H%M%S).json
```

The backup contains project content and must receive the same access controls as the application data.

## Restore the local API store

Stop the API, verify the backup file, and replace the configured store:

```sh
cp backups/projects-YYYYMMDD-HHMMSS.json .data/projects.json
```

Keep the previous file until the restored data is verified. For PostgreSQL deployments, use `pg_dump` and `pg_restore` and test the restore procedure before relying on it.

## Conversion operations

PDF and DOCX conversion invokes `pandoc` with fixed arguments in an isolated temporary directory. The API returns Markdown even when conversion is unavailable. Do not expose conversion endpoints publicly until Pandoc and its PDF engine are pinned in the deployment image and resource limits are enforced at the process/container boundary.
