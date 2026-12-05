# modules/requests/

Homeowner job requests. Follows the shape and dependency rules in `../CLAUDE.md`.

## Rules

- A homeowner sees only their own requests. For a row they do not own, return 404, not 403.
- Contractors see request details without homeowner contact data. Contact details come only from `contacts/`.
- Never put customer personal data in logs, fixtures or error messages.
- Uses `templates` through its exported service, never its repository.
- Exports `deleteForUser` or `anonymizeForUser` for the `privacy` module.
