# Architecture (web)

Next.js 16 App Router, server-first. Web is a thin client of the NestJS API: it never touches the database. Read [PRODUCT.md](./PRODUCT.md) for users and principles, and [AGENTS.md](./AGENTS.md) for working rules.

## Layers and dependency direction

Imports point down only. A layer may import the layers listed for it and nothing above it.

| Folder                 | Holds                                                                                   | May import                                                         |
| ---------------------- | --------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| `app/`                 | Routes and layouts only. Thin: fetch, then render domain components.                    | everything below                                                   |
| `components/<domain>/` | UI per domain. Server Components by default. `components/ui/` holds shared primitives.  | `actions`, `hooks`, `stores`, `lib`, `types`, `constants`, `utils` |
| `actions/`             | Server Actions (`'use server'`), one file per domain. Thin.                             | `lib`, `types`, `constants`, `utils`                               |
| `hooks/`               | Plain React hooks (client only). No data fetching.                                      | `stores`, `lib`, `types`, `constants`, `utils`                     |
| `stores/`              | Zustand client UI state.                                                                | `types`, `lib`, `utils`, `configs`                                 |
| `lib/`                 | `lib/api/` (server-only API client), `lib/schemas/` (zod), domain logic, Clerk helpers. | `types`, `constants`, `configs`, `utils`                           |
| `configs/`             | Runtime setup: validated env access, feature flags.                                     | `constants`, `types`                                               |
| `constants/`           | Static, side-effect-free values.                                                        | `types` only                                                       |
| `utils/`               | Small pure helpers.                                                                     | `types`, `constants`, `lib` formatters                             |
| `types/`               | Declarations only.                                                                      | nothing upward                                                     |
| `proxy.ts`             | Clerk request gate (Next 16 name for middleware).                                       | Clerk only                                                         |

## Dependency map

Arrows read "imports". Solid boxes run on the server, dashed boxes run in the browser.

```mermaid
flowchart TD
    app["app/ (routes)"] --> comp["components/domain"]
    app --> act["actions/"]
    app --> lib
    comp --> act
    comp --> hooks["hooks/"]
    comp --> stores["stores/"]
    comp --> lib
    act --> lib["lib/ (api, schemas, domain)"]
    hooks --> stores
    hooks --> lib
    stores --> lib
    lib --> configs["configs/"]
    lib --> utils["utils/"]
    configs --> constants["constants/"]
    utils --> constants
    constants --> types["types/"]
    configs --> types
    lib --> types

    classDef client stroke-dasharray: 5 5
    class hooks,stores client
```

## Request flow

Read path (server) and write path (Server Action). Web never reaches the database.

```mermaid
sequenceDiagram
    actor U as User
    participant P as proxy.ts (Clerk)
    participant R as app/ route
    participant C as components/domain
    participant L as lib/api
    participant A as NestJS API
    participant D as Neon (Prisma)

    U->>P: request page
    P->>R: pass (session cookie)
    R->>C: render in Suspense
    C->>L: getQuotes(), getBenchmark()
    L->>A: fetch + Clerk token
    A->>D: query
    D-->>A: rows
    A-->>L: JSON
    L-->>C: zod-parsed data
    C-->>U: HTML stream

    U->>C: submit form (client leaf)
    C->>L: via actions/ (check session, zod)
    L->>A: POST + Clerk token
    A-->>L: result
    L-->>C: { ok, data }
    C-->>U: revalidateTag, fresh UI
```

## Where to start

Build from the bottom of the dependency map up, so each layer has what it imports. Do not start at `app/`.

1. `types/`, `constants/`: shared shapes and static values. Needs the API contract for one endpoint first (undecided today: quote category and entry method).
2. `configs/`: validated env access.
3. `utils/`: pure helpers, only as needed.
4. `lib/schemas/`, then `lib/api/`: zod schemas, then the server-only client with the Clerk token. Pause and confirm before this step.
5. `proxy.ts`: protect the signed-in routes. Pause and confirm.
6. `components/ui/`: primitives, after DESIGN.md exists.
7. `actions/`: first write path (create a quote).
8. `components/<domain>/`: first domain (quotes), then `stores/` and `hooks/` only when a client leaf needs them.
9. `app/`: routes last, thin, wiring the above. First slice: signed-in quote list, then quote entry, then the comparison verdict.

## Server and client rules

- Components are Server Components by default. Add `'use client'` only on the smallest leaf that needs state, effects or browser APIs. Pass only serializable props across the boundary.
- `cacheComponents` is on. Read runtime data (`cookies()`, `headers()`, `searchParams`, Clerk `auth()`) inside a component wrapped in `<Suspense>`, so the rest of the page prerenders as a static shell.
- Cache only shared, non-personal data (for example market benchmark reference data) with `'use cache'`, `cacheLife` and `cacheTag`. Never cache a user's quote data in a shared cache, and never put it in a cache key.
- Do not read request data inside a `'use cache'` scope. Read it outside and pass it in as an argument.

## Data access

- `lib/api/` is the only code that calls the NestJS API. It is server-only, attaches the Clerk token, has one function per endpoint, and parses responses with zod from `lib/schemas/`.
- Components and actions call `lib/api/` functions. They do not call `fetch` for the API directly.
- Client components do not fetch. Server data reaches them as props, or through a Server Action.

## Server Actions

- Treat every action as a public endpoint. Inside each one: check the session, validate input with zod, then call `lib/api/`, then refresh with `revalidateTag` or `revalidatePath`.
- Return a typed result (`{ ok: true, data } | { ok: false, error }`) for expected failures. Throw only for bugs.
- Forms use react-hook-form with the same zod schema on the client and in the action.

## Routes (`app/`)

- Only route files live here: `page`, `layout`, `loading`, `error`, `not-found`, `route`, `template`, `default`. Every other file goes in a layer folder, so nothing is routable by accident.
- Folder names are kebab-case. Use route groups for shared layouts only, for example `(public)` and `(app)` for the signed-in area.
- Dynamic segments are named for what they identify: `[quoteId]`. Params are strings. Validate them before use.
- Every data route gets `loading.tsx` and `error.tsx` where it fetches.
- Renaming or moving a route changes its URL. Update every `Link`, `redirect` and `revalidatePath`.

## State

- Server data is not copied into a store. Stores hold UI state only (selection, drafts, dialogs).
- Select narrowly: `useXStore((s) => s.field)`. Do not subscribe to the whole store.
- Do not use React Context for state a store already covers.

## Naming and style

- Component files are PascalCase `.tsx`. Hooks are `useX.ts`. Helpers and everything else are camelCase `.ts`. Markdown files are kebab-case.
- Imports use `@/`. No relative imports across folders. Use `import type` for types.
- Semantic HTML and accessibility attributes on every interactive element.
- Styling: Tailwind 4 with the tokens in DESIGN.md. No hardcoded colors or spacing a token covers.
- Comments: one short sentence.
- Barrels: none that mix server and client code. Import by file path. Pure type or constant folders may have an `index.ts`.
- Tests: none configured yet. When a runner is added, tests sit in `__tests__/` beside the code.

## Sensitive: pause and confirm before editing

`proxy.ts`, `lib/api/` token handling, anything using Clerk `auth()`, any action that touches auth or payments, `configs/env`. A mistake here exposes data or opens a route.

## Privacy

Quote data is personal and financial. Never put it in code, fixtures, logs, error messages, cache keys or analytics. `lib/api/` must not log request or response bodies. Never read, print or commit `.env` values.

## Do not

- Do not import Prisma or any database client in `web/`.
- Do not put components, helpers, constants, types or tests in `app/`.
- Do not write business logic or fairness rules in a component. The API owns normalization and benchmarking; web only displays results.
- Do not import `lib/api/` (server-only) from a client component.
- Do not import upward (see the layer table). Do not add an import cycle.
- Do not add a dependency without saying so first.

## Known gaps

- DESIGN.md does not exist yet. Tokens are undefined.
- Currency and money formatting are undecided. Add `lib/money.ts` when decided.
- i18n is not adopted.
- `server-only` is not in package.json. Confirm Next's built-in handling before relying on it.
