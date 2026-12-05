# test/

End-to-end tests: real HTTP and real Postgres. Files are `*.e2e-spec.ts`, run with `bun run test:e2e` (config: `vitest.config.e2e.ts`).

## Rules

- Unit tests do not live here. They sit beside the code as `*.spec.ts`.
- Keep an RBAC deny matrix: every route is tested for no token (401), wrong role (403) and other user's row (404).
- Confirm guard order here: `ClerkAuthGuard` runs before `RolesGuard`.
- Use fake data only. Never put real customer personal data in fixtures.
- Never point tests at a production database or read real credentials.
- Vitest: use `vi.fn()`, never `jest.fn()`. Relative imports end in `.js`.
- Cover the behaviour you change with focused tests rather than broad suites.
