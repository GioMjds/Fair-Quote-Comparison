# src/quote-core/

Pure quote validation and totals. Planned, nothing written yet.

## Rules

- Imports nothing: no NestJS, Prisma, clock or env. Pure functions only. Time and ids come in as arguments.
- Services call it. Services never re-add amounts themselves.
- The server total always wins over any web preview.
- Totals are computed from lines on read. Never store them.
- Every function has unit tests beside it (`*.spec.ts`).
- Open decision: `web/` also needs this logic for previews. Decide before writing whether it stays here or becomes a shared package outside both apps. See `api/ARCHITECTURE.md`.
