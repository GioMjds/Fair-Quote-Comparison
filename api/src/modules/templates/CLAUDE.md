# modules/templates/

Versioned scope templates that requests and quotes are built from. Follows the shape and dependency rules in `../CLAUDE.md`.

## Rules

- Versions are immutable once published. A change creates a new version.
- Requests and quotes keep a reference to the exact version they used.
- Reads are open to the roles that need them; writes are admin only.
- Line shape validation and totals belong in `quote-core`, not here.
