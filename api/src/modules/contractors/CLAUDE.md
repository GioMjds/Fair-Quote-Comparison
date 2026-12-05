# modules/contractors/

Contractor profile and admin verification. Follows the shape and dependency rules in `../CLAUDE.md`.

## Rules

- A contractor edits only their own profile. The service checks ownership; return 404 for other contractors' rows.
- Verification status changes are admin only (`@Roles`). The service re-checks the transition, not just the role.
- Repository selects only the columns the response needs. Never return contact details from here (see `contacts/`).
- Exports `deleteForUser` or `anonymizeForUser` for the `privacy` module.
