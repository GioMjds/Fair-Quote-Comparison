# Fair Quote Comparison Project

Homeowners can't tell whether a repair quote is fair, because each contractor scopes the job differently: materials included or not, line items versus a single "service" price. This product puts every quote on the same versioned scope template, so quotes can be compared like with like.

Launch scope: one category (residential aircon cleaning and servicing) in one city in Laguna.

## Status

- **Validation first.** No product features get built until the manual validation round is done: 10 contractors quote the same written scope (form or spreadsheet, not the app), 5 homeowners see the comparison, and we test whether they will pay for a quote review.
- **Done:** `quote-core`, a pure TypeScript module for quote validation and totals, with 9 passing tests.
- **Planned, not built:** `apps/web`, `apps/api`, the Prisma schema and migrations, auth, and deployment.

## Stack

| Layer                       | Choice                                                                            |
| --------------------------- | --------------------------------------------------------------------------------- |
| Runtime and package manager | Bun (workspaces)                                                                  |
| Frontend                    | Next.js (App Router), `@clerk/nextjs`                                             |
| Backend                     | NestJS. Clerk session tokens are verified in a NestJS guard with `@clerk/backend` |
| Database                    | PostgreSQL on Neon, through Prisma (used inside NestJS)                           |
| Domain logic                | `packages/quote-core`, pure TS with no framework or DB, tested with `bun test`    |
| Cache                       | None for now. No Redis until there is a measured need                             |

## Repository layout (planned)

```folder
apps/
  web/            # planned: Next.js front end, thin (no business rules)
  api/            # planned: NestJS, owns auth/RBAC, validation, totals, masking
packages/
  quote-core/     # exists: validateQuote(template, lines, now)
package.json      # planned: Bun workspace root
```

Today `quote-core` lives on its own (in the shared project files as `quote-core/`). It moves to `packages/quote-core` when the workspace is created.

## Prerequisites

- [Bun](https://bun.sh) 1.x
- Later, for the apps: a Neon Postgres database and a Clerk application (keys go in `.env` files, which are never committed)

## Setup and tests

Only `quote-core` can be run today:

```bash
cd quote-core          # packages/quote-core once the workspace exists
bun install
bun test               # or: bun run test
```

The tests cover these rules: a missing required line is rejected, 0 is accepted and means "not applicable", the total sums money lines only, and a quote is expired only when `now` is strictly after `valid_until`.

Workspace-level scripts (dev, build, migrate) will be added and documented here when `apps/` exists.

## Key invariants

These rules hold everywhere. They are enforced on the server, never only in the UI.

1. **Server-side RBAC.** Roles are Homeowner, Contractor and Admin. The role is stored in our own database, which is the source of truth (not Clerk metadata). Every API route checks the role, and there are tests for denied access.
2. **Money is integer centavos.** No floats. Totals are computed on the server only, by `quote-core`. Client-sent totals are ignored.
3. **Every template line is required.** Contractors enter 0 for "not applicable", which separates "not included" from "not stated". Contractors cannot add free-text lines.
4. **Templates are data.** They are versioned (`category` + `version`), so a new category needs no code change. A quote is always tied to the template version it was made from.
5. **`valid_until` is end of day, Asia/Manila.** It is stored as 23:59:59.999 Manila time (UTC+8) on the chosen date. _Not yet applied in `quote-core`, which still compares the instant it is given._
6. **Contact masking.** A contractor sees no homeowner phone number or exact address until their quote is accepted.
7. **Privacy (RA 10173, Data Privacy Act).** Collect the minimum, support deletion on request, and confirm the details with a lawyer before launch.
8. **Outlier flags only with real data.** Show "high/low" flags only when the benchmark data is real, dated and sourced.

## Non-functional targets

- The comparison page with up to 10 quotes loads in about 1 second or less on mobile.
- Low-cost deployment that one person can run: managed Postgres and free-tier hosting for the MVP.
- English and Filipino, with peso formatting.

## Open items

- Which city in Laguna for the pilot.
- How contractors are verified (business registration or trade credential).
- Whether outlier flags ship in the MVP (depends on having real benchmark data).
- Apply the end-of-day Asia/Manila rule for `valid_until` in `quote-core`.
- Who pays: homeowners first. If fewer than 3 of about 10 homeowners pay for a manual quote review, switch to contractors paying for qualified leads.

## Background

The full brief, with roles, risks, the increment 1 Prisma schema and the aircon template v1 seed, is in `Quote-Comparison-Project-Brief.md`. Where the brief and this README differ (the brief defers NestJS and uses Jest), this README reflects the later decisions.
