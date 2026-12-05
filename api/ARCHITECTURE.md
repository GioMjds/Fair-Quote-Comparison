# api architecture

NestJS backend for Fair Quote Comparison. This file explains _why_ the layout is what it is. The `CLAUDE.md` and `AGENTS.md` files hold the rules an AI assistant follows.

## Status

The project is new: the folders below exist, but they hold only rules (`CLAUDE.md`) and `.gitkeep` files. No domain code, Prisma schema or Clerk wiring yet. `web/` and `api/` are sibling folders with separate git repos (no `apps/` or `packages/` folder, no monorepo tooling). `api/CLAUDE.md` imports `AGENTS.md`. Each parent folder and each domain module has its own `CLAUDE.md`; the four `core/` subfolders are covered by `core/CLAUDE.md`. Files marked _planned_ are created when their first feature lands.

## Layout (target)

Paths are relative to `api/`.

```folder
CLAUDE.md                     # imports AGENTS.md (exists)
prisma/                       # CLAUDE.md; planned: schema.prisma, migrations/, seed.ts
src/
  main.ts                     # bootstrap: global pipes, filters, CORS
  app.module.ts               # imports CoreModule + every domain module
  core/                       # CLAUDE.md; cross-cutting infrastructure, no domain rules
    config/                   # .gitkeep; env schema, validated at boot
    prisma/                   # .gitkeep; PrismaService (the single client)
    auth/                     # .gitkeep; Clerk guard, RolesGuard, @Public, @Roles, @CurrentUser
    http/                     # .gitkeep; exception filter, Prisma error mapping
  modules/                    # CLAUDE.md; one folder per domain, each with its own CLAUDE.md
    users/                    # our User row: Clerk id -> role
    contractors/              # contractor profile, admin verification
    templates/                # versioned scope templates
    requests/                 # homeowner job requests
    quotes/                   # submit, compare, accept
    contacts/                 # masked homeowner contact details
    privacy/                  # RA 10173 deletion
  quote-core/                 # CLAUDE.md; pure validation and totals (location open, see below)
test/                         # CLAUDE.md; e2e (*.e2e-spec.ts): real HTTP + real Postgres, RBAC deny matrix
```

Open decision: `quote-core` must also be usable by `web/` for previews. Either keep it in `api/src/quote-core/` and copy or publish it later, or create a shared package outside both apps. Decide before writing it. The rule that it imports nothing from NestJS, Prisma, clock or env holds either way.

## Conventions

- ESM only (`"type": "module"`, `nodenext`): relative imports end in `.js`, no `__dirname` (use `import.meta.dirname`).
- Tests use Vitest, so mocks are `vi.fn()`, never `jest.fn()`. Unit tests (`*.spec.ts`) sit beside the code, e2e tests (`*.e2e-spec.ts`) live in `test/`.
- Package manager is bun; the runtime is whatever the first spike confirms (see below).

Each domain module has the same shape:

```folder
quotes/
  quotes.module.ts
  quotes.controller.ts        # HTTP only
  quotes.service.ts           # use cases, ownership checks, calls quote-core
  quotes.repository.ts        # the only file in the module that touches Prisma
  quotes.mapper.ts            # optional: row -> response, row -> quote-core input
  dto/                        # request schemas (Standard Schema, e.g. Zod) with inferred types, and response types
  quotes.service.spec.ts      # unit tests with a fake repository
```

## Request flow

```text
HTTP -> ClerkAuthGuard -> RolesGuard -> StandardSchemaValidationPipe -> Controller
     -> Service (ownership, quote-core, transaction) -> Repository (Prisma, explicit select)
     -> Mapper -> response DTO
```

## Dependency rules

| Layer        | May import                                                             | Must not import                              |
| ------------ | ---------------------------------------------------------------------- | -------------------------------------------- |
| `controller` | its own service, `dto/`, `core/auth` decorators                        | repositories, `PrismaService`, `quote-core`  |
| `service`    | its own repository, other modules' **exported services**, `quote-core` | other modules' repositories, `PrismaService` |
| `repository` | `core/prisma`, Prisma types                                            | services, controllers, HTTP exceptions       |
| `core/`      | `@nestjs/*`, `@clerk/backend`, Prisma                                  | anything in `modules/`                       |
| `quote-core` | nothing                                                                | NestJS, Prisma, clock, env                   |

No module cycles. If two modules need each other, the shared part moves down into one of them or into `quote-core`. `forwardRef` is not allowed.

## Why each choice

1. **Modules per domain, not per layer.** A change to "quotes" touches one folder. The AI loads one `CLAUDE.md` and the files beside it instead of hunting across `controllers/`, `services/`, `repositories/`. Principle: colocate what changes together.
2. **Thin controllers.** Controllers only map HTTP to a service call. Business rules in controllers cannot be unit tested without HTTP and get duplicated across routes.
3. **Repository per module, even though Prisma is already an abstraction.** The point is not swapping databases. It is one place per domain that decides _which columns leave the database_. With contact masking and RA 10173, that chokepoint is the privacy control. It also lets service tests use a plain fake object instead of a mocked Prisma client.
4. **Domain math in `quote-core`, not in services.** Validation and totals are pure and already tested. Services orchestrate; they never re-add amounts. One implementation means web previews and server totals cannot drift (and the server value always wins).
5. **Two-step authorization.** Guards answer _"what kind of user is this?"_ (role). Services answer _"may this user touch this row?"_ (ownership). Guards cannot know row ownership without a query, so ownership lives in the service, next to the query.
6. **Deny by default.** `ClerkAuthGuard` and `RolesGuard` are global. A route is public only with an explicit `@Public()`. Forgetting a decorator fails closed, not open.
7. **Not found instead of forbidden for other users' rows.** Returning 404 for a request the caller does not own avoids leaking that it exists.
8. **`contacts` as its own module.** Contact details sit in a separate table, and only `contacts.repository.ts` reads it. Every unmask goes through one function that checks "is there an ACCEPTED quote from this contractor on this request". One place to audit, one place to test.
9. **`privacy` orchestrates deletion through other modules' services.** It never reaches into their tables. Each module exports a `deleteForUser`/`anonymizeForUser` that knows its own data.
10. **`core/` cannot import `modules/`.** Infrastructure stays reusable and the dependency graph stays a tree. The auth guard needs a User lookup, so `core/auth` owns a tiny `auth.repository.ts` for that single read; `modules/users` owns writes (onboarding, role changes).
11. **No stored totals.** Totals are computed from lines on read. Ten quotes x six lines is trivial, and a stored total can drift from its lines. Revisit only if a measured query needs it.
12. **Few folders on purpose.** No `shared/`, `utils/`, `interfaces/`, `entities/` folders until two modules actually need the same thing. Prisma types are the entities.

## Things to verify early (one spike, before real features)

These are assumptions, not facts. Check the current docs:

- **Runtime.** Tests stay on Vitest. Confirm `nest start --watch` and a one-route app with an injected service run under the chosen runtime (Bun or Node, installed with Bun). Standard Schema validation needs no decorator metadata, so only Nest DI itself is at stake.
- **Validation library.** The project prefers Standard Schema. Zod (or similar) is not installed yet: get approval before adding it. `class-validator` with `ValidationPipe` is the fallback.
- **Clerk verification.** Check first-party `@nestjs/authentication` and `@nestjs/authorization` before hand-rolling `ClerkAuthGuard` and `RolesGuard`. Then confirm the current `@clerk/backend` function for verifying a session token and the options it needs (secret key or JWT key, authorized parties). Auth work needs user confirmation before it starts.
- **Prisma + Neon.** Confirm where the pooled and direct connection URLs go for your Prisma version (`schema.prisma` vs `prisma.config.ts`) and whether a driver adapter is required. The first schema migration needs user confirmation.
- **Guard order.** Confirm `ClerkAuthGuard` runs before `RolesGuard` with an e2e test: no token -> 401, wrong role -> 403.

## Deliberately not included

Redis, queues, CQRS, event bus, microservices, GraphQL, a benchmarks module, outlier flags. Each waits for a measured need or for the brief's validation steps to pass.
