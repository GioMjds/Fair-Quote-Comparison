# modules/users/

Our own User row: maps a Clerk id to a role. Follows the shape and dependency rules in `../CLAUDE.md`.

## Rules

- Owns all User writes: onboarding and role changes. `core/auth` only reads the User (one query in `auth.repository.ts`).
- The Clerk id is the link to the identity provider. Do not copy other Clerk profile data here without a clear need.
- Role changes are sensitive. Confirm with the user before changing auth or role logic.
- Export a service method for other modules that need a user. They must not import this module's repository.
- Exports `deleteForUser` or `anonymizeForUser` for the `privacy` module.
