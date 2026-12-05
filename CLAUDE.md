# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository layout

Two independent apps in one folder. The root is not a git repo: `web/` and `api/` each have their own `.git`, so run git commands inside the app you changed. `.github/CODEOWNERS` and a root `.env` sit at the top level.

| Dir    | Stack                                  | Package manager |
| ------ | -------------------------------------- | --------------- |
| `web/` | Next.js 16 (App Router), React 19, Tailwind 4 | bun (`bun.lock`) |
| `api/` | NestJS 12, ESM, Vitest, oxlint         | bun (`bun.lock`) |

Target stack: PostgreSQL on NeonDB via Prisma ORM, Clerk for authentication. None of Prisma, Clerk or a DB module is installed yet; `api/src` is still the Nest starter (`AppController`, `AppService`) and `web/app` the create-next-app starter. Check `package.json` before assuming a dependency exists.

Each app has its own `AGENTS.md` with framework guidance. `api/CLAUDE.md` imports `api/AGENTS.md`. Read the one for the app you are editing.

## Commands

Run from inside `web/` or `api/`.

### api

```bash
bun run start:dev        # nest start --watch (PORT, default 3000)
bun run build            # nest build (cleans dist/)
bun run lint             # oxlint --type-aware src/ test/
bun run format           # prettier --write (single quotes, trailing commas)
bun run test             # vitest run, matches **/*.spec.ts (unit, beside source)
bun run test:e2e         # vitest, matches **/*.e2e-spec.ts (in test/)
bunx vitest run src/app.controller.spec.ts        # one file
bunx vitest run -t "Hello World"                  # one test by name
```

### web

```bash
bun dev                  # next dev
bun run build            # next build
bun run lint             # eslint (flat config, eslint-config-next)
```

`web` has no test runner configured.

## Architecture notes

### api (NestJS)

- ESM only (`"type": "module"`, `nodenext`): relative imports must end in `.js`, no `__dirname` (use `import.meta.dirname`), top-level `await` is used in `main.ts`.
- Tests use Vitest, so mocks are `vi.fn()`, never `jest.fn()`. `globals: true` is on. Unit and e2e use separate configs (`vitest.config.ts`, `vitest.config.e2e.ts`).
- Nest 12 is newer than most training data. Docs index: https://docs.nestjs.com/llms.txt. Skills live in `api/.claude/skills/` (nestjs, nestjs-auth, nestjs-data, nestjs-feature, nestjs-production, nestjs-testing). Prefer first-party `@nestjs/*` packages (config, throttler, swagger, etc.) before adding another library.
- Validation: prefer Standard Schema (Zod etc.) with `StandardSchemaValidationPipe` and `@Body({ schema })` over class-validator.
- `oxlint` has `no-floating-promises` as an error; `no-explicit-any` is off.

### web (Next.js)

- `next.config.ts` enables `cacheComponents` and `partialPrefetching`, and wires Tailwind through `@tailwindcss/turbopack`. Both are new APIs: read `web/AGENTS.md` and the docs before writing data-fetching or caching code.
- Path alias `@/*` maps to the `web/` root.

## Working rules

- Follow the style of surrounding code. Keep new modules small and flag files that grow too big.
- Use only dependencies already in the project's `package.json`. If a new one is truly needed, say so first.
- Prefer semantic HTML and accessibility attributes in `.tsx` files.
- Comments: one short sentence, no emojis or special characters.
- Pause and confirm with the user before touching auth, payments, or running a Prisma schema migration.
- Never read, print or commit credentials (`.env`, connection strings, Clerk keys). Never put customer personal data in code, fixtures or logs.
- Ambiguous requirement: state the assumption and proceed.
- Commit after significant changes, small and atomic, clear messages. Never push without being asked. Do not commit activity logs or docs automatically.
- Markdown filenames use kebab-case.
- Keep `activity-log.md` in `/docs` for hand-off notes.

## After each task

Report, tersely:

- User workflow: what the user sees and how they interact with the change (per role if role-based).
- How the code works and fits the system; assumptions and decisions made.
- UI changes: save a screenshot in `docs/screenshots` and reference it. Record a video in `docs/videos` when practical.

## Tooling

Global rules in `~/.claude/rules/` already cover graphify, Serena, ponytail, caveman and Context7: do not restate them here. Serena projects: `web/.serena` and `api/.serena`.
