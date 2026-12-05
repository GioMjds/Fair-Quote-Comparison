# src/modules/

One folder per domain: `users`, `contractors`, `templates`, `requests`, `quotes`, `contacts`, `privacy`.

## Module shape

```folder
quotes/
  quotes.module.ts
  quotes.controller.ts   # HTTP only
  quotes.service.ts      # use cases, ownership checks, calls quote-core
  quotes.repository.ts   # the only file in the module that touches Prisma
  quotes.mapper.ts       # optional: row -> response, row -> quote-core input
  dto/                   # request schemas (Standard Schema) with inferred types, response types
  quotes.service.spec.ts # unit test with a fake repository
```

## Dependency rules

| Layer | May import | Must not import |
| --- | --- | --- |
| controller | its own service, `dto/`, `core/auth` decorators | repositories, `PrismaService`, `quote-core` |
| service | its own repository, other modules' exported services, `quote-core` | other modules' repositories, `PrismaService` |
| repository | `core/prisma`, Prisma types | services, controllers, HTTP exceptions |

## Rules

- No module cycles. `forwardRef` is not allowed. If two modules need each other, move the shared part into one of them or into `quote-core`.
- Repositories use an explicit `select`. They decide which columns leave the database.
- Ownership ("may this user touch this row?") is checked in the service. For rows the caller does not own, return 404, not 403.
- Validate requests with Standard Schema via `StandardSchemaValidationPipe` and `@Body({ schema })`.
- No `shared/`, `utils/`, `interfaces/` or `entities/` folders until two modules actually need the same thing. Prisma types are the entities.
- Relative imports end in `.js`. Mocks use `vi.fn()`.
