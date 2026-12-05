# prisma/

Database schema for PostgreSQL on NeonDB. Planned contents: `schema.prisma`, `migrations/`, `seed.ts`.

## Rules

- Pause and confirm with the user before running any schema migration.
- Never read, print or commit connection strings or `.env` values.
- Seed data is fake. Never put real customer personal data in seeds or fixtures.
- Contact details live in their own table, separate from requests and quotes (see `src/modules/contacts/CLAUDE.md`).
- Do not store quote totals. They are computed from lines (see `src/quote-core/CLAUDE.md`).
- Pooled vs direct connection URL placement depends on the Prisma version: check current docs before wiring (spike in `ARCHITECTURE.md`).
- Only `PrismaService` in `src/core/prisma/` creates a client. Only module repositories use it.
