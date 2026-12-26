# Exact-Match Filter with a Qdrant Full-Text Index

**Summary**: Use a Qdrant full-text payload index on chunk text as a hard filter for exact strings such as error codes, account numbers or identifiers, on top of hybrid search.
**Sources**: Design discussion on the user's call (2026-12-26); Qdrant hybrid queries docs (read 2026-12-26).
**Last updated**: 2026-12-26
**Status**: Proposed (2026-12-26)

---

## Rule

- Create a full-text index on payload `text` (word tokenizer, lowercase).
- The search tool takes an optional `must_contain` list. Each item becomes a `match: { text: ... }` filter condition, applied to both prefetch branches, so only chunks containing that exact token are ranked.
- Hybrid ranking still orders the filtered set ([[decisions/hybrid-dense-sparse-rrf]]).

## When the agent should use it

- Error codes (`E1042`), account codes, exact function names, ticket ids.
- Not for normal questions: a filter that matches nothing returns nothing.

## Related pages

- [[index]]
- [[patterns/index]]
- [[concepts/qdrant-hybrid-search]]
- [[patterns/identifier-splitting-at-ingest]]
- [[tasks/hosted-brain/06-hybrid-search]]
