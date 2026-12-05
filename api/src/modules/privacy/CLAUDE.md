# modules/privacy/

RA 10173 (Philippine Data Privacy Act) deletion. Follows the shape and dependency rules in `../CLAUDE.md`.

## Rules

- Orchestrates deletion through other modules' exported services (`deleteForUser` or `anonymizeForUser`). It never reads or writes their tables and never imports their repositories.
- Each module owns the knowledge of its own data. When a module gains personal data, it must add its method here, in the same change.
- A user can request deletion only for themselves. Admin-triggered deletion needs an explicit role check.
- Deletion is irreversible. Confirm with the user before changing its logic.
- Do not log personal data while deleting. Log only ids and outcomes.
