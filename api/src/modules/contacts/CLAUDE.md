# modules/contacts/

Masked homeowner contact details. This is the privacy chokepoint. Follows `../CLAUDE.md`, plus the stricter rules below.

## Rules

- Contact details sit in a separate table. Only `contacts.repository.ts` reads it. No other module or repository may query it.
- Every unmask goes through one function that checks: there is an ACCEPTED quote from this contractor on this request. Do not add a second path.
- Default responses are masked. Unmasked data is returned only by that one function.
- Never log contact details, never put them in error messages, fixtures or test snapshots.
- Any change here needs a test for both the allowed and denied case.
- Confirm with the user before changing the unmask rule.
- Exports `deleteForUser` or `anonymizeForUser` for the `privacy` module.
