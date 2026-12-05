# src/core/

Cross-cutting infrastructure. No domain rules.

| Folder | Purpose |
| --- | --- |
| `config/` | Env schema, validated at boot |
| `prisma/` | `PrismaService`, the single client |
| `auth/` | Clerk guard, `RolesGuard`, `@Public`, `@Roles`, `@CurrentUser` |
| `http/` | Exception filter, Prisma error mapping |

## Rules

- `core/` must not import anything from `modules/`. It may import `@nestjs/*`, `@clerk/backend` and Prisma.
- Deny by default: `ClerkAuthGuard` and `RolesGuard` are global. A route is public only with an explicit `@Public()`.
- `ClerkAuthGuard` runs before `RolesGuard`: no token gives 401, wrong role gives 403.
- The guard needs a User lookup, so `auth/` owns one small `auth.repository.ts` for that read only. `modules/users` owns all User writes.
- Guards check role only. Row ownership is checked in services.
- Check first-party `@nestjs/authentication` and `@nestjs/authorization` before hand-rolling auth.
- Confirm with the user before changing anything in `auth/`.
- Never log tokens or Clerk keys.
