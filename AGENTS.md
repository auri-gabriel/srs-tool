# Engineering instructions

Build a standards-oriented SRS authoring web application. Read `.codex/GOAL.md`, `docs/PRODUCT.md`, `docs/ARCHITECTURE.md`, and `docs/STANDARDS.md` before implementation. These are initial specifications, not evidence of completed work.

Use English and ASD-STE100-inspired technical writing. Prefer active voice, consistent terms, short sentences and explicit conditions. Do not claim formal compliance. Use RFC 2119/8174 keywords only for normative requirements with an explicit interpretation notice.

Apply ISO/IEC 25010 quality characteristics, separation of concerns, high cohesion, low coupling, SOLID, KISS and YAGNI proportionally. Keep domain logic independent of React, NestJS, Prisma and Pandoc. Avoid large files and speculative abstractions. Preserve existing behavior unless authorized. Use strict TypeScript and validate all external inputs. Never suppress warnings to pass checks.

For each focused cycle: inspect, specify acceptance criteria, implement, test, run relevant lint/type/build checks, review diff, update documentation, then create a Conventional Commit using the configured Git identity. Do not commit unrelated user changes or secrets. Do not push or rewrite history without authorization. If verification fails, fix it or report the blocker; never claim unexecuted checks passed. Continue through authorized milestones. Record significant decisions in ADRs and maintain a progress checklist. Do not introduce dependencies without evaluating maintenance, security and complexity.

Report changes, decisions, test results, commit hashes, limitations and remaining work. Follow any stricter global engineering instructions.
