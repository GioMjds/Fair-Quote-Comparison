# src/quote-core/

Pure quote validation, totals and comparison.

| File | Purpose |
| --- | --- |
| `quote-core.types.ts` | Shared input and result types |
| `valid-until.ts` | `manilaEndOfDay`, `isTodayOrLater` (Asia/Manila, fixed UTC+8) |
| `validate-quote.ts` | `validateQuote(templateLines, lines, now)`, collects all errors |
| `totals.ts` | `computeTotal`: plain sum of `money` lines in centavos |
| `compare.ts` | `compareQuotes`: line matrix, totals, `expired` flag. No ranking |

## Rules

- Imports nothing: no NestJS, Prisma, clock or env. Pure functions only. Time and ids come in as arguments.
- Services call it. Services never re-add amounts themselves.
- The server total always wins over any web preview.
- Totals are computed from lines on read. Never store them.
- Every function has unit tests beside it (`*.spec.ts`).
- Decided 2026-12-06: this code lives in `api/` only. `web/` calls the API for totals and does not copy the math. See `docs/intent/quote-core.md`.
- `0` on a `money` line means not applicable. `quantity` and `date` lines are never added.
- `valid_until` must be today or later in Manila time and expires after 23:59:59.999 Asia/Manila on that date.
- A template must have exactly one `date` line (the `valid_until` line).
