# modules/quotes/

Submit, compare and accept quotes. Follows the shape and dependency rules in `../CLAUDE.md`.

## Rules

- Validation and totals come from `quote-core`, called in the service. The controller never imports it. Never re-add amounts in the service.
- No stored totals. Compute from lines on read. The server value wins over any web preview.
- A contractor submits and edits only their own quotes. A homeowner compares and accepts only quotes on their own requests. Other users' rows return 404.
- Accepting a quote runs in one transaction. Only one quote per request can be ACCEPTED.
- ACCEPTED status is what unlocks contact details in `contacts/`. Do not duplicate that check here.
- Exports `deleteForUser` or `anonymizeForUser` for the `privacy` module.
