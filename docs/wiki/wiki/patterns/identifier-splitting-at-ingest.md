# Identifier Splitting at Ingest

**Summary**: Split code identifiers into their word parts at ingest (getUserById also stored as get, user, by, id) and index both forms, so a search for "user by id" finds `getUserById`.
**Sources**: Design discussion on the user's call (2026-12-26).
**Last updated**: 2026-12-26
**Status**: Proposed (2026-12-26)

---

## Rule

For each chunk, find identifier-like tokens (camelCase, PascalCase, snake_case, kebab-case, dotted paths such as `ledger.post_entry`) and:

1. Keep the original token in the text, unchanged.
2. Add the lowercased parts to a payload list `identifiers` (keyword index) and append them to the text sent to the sparse encoder, so sparse weights include both `getuserbyid` and `get`, `user`, `by`, `id`.

Splitting rules (my pick): split on `_`, `-`, `.`, `/`, lower-to-upper case changes, and letter/digit boundaries; keep acronyms together (`parseHTTPRequest` -> parse, http, request); drop parts shorter than 2 characters except digits.

## Query side

Apply the same splitter to the query before sparse encoding, so `getUserById` and "user by id" both match.

## Self-check

A small unit test table of inputs and expected parts ships with the splitter ([[tasks/hosted-brain/13-tests-and-retrieval-eval]]).

## Related pages

- [[index]]
- [[patterns/index]]
- [[decisions/hybrid-dense-sparse-rrf]]
- [[patterns/exact-match-full-text-filter]]
- [[tasks/hosted-brain/05-ingest-pipeline]]
