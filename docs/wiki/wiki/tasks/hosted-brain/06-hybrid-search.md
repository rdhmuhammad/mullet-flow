# KS-06 Hybrid Search

**Summary**: Search function that encodes a query once, runs dense and sparse prefetch in Qdrant, fuses with RRF and returns cited chunks, with optional category and exact-match filters.
**Phase**: 1 - Core retrieval
**Status**: Todo
**Depends on**: [[tasks/hosted-brain/05-ingest-pipeline]]
**Last updated**: 2026-12-26

---

## Scope

- `search(query, category=None, must_contain=[], limit=10)`: split identifiers in the query, encode with BGE-M3, one Qdrant Query API call with two prefetches (`dense`, `sparse`, 40 each) and `rrf` fusion.
- Filters (category keyword, `must_contain` full-text) applied to both prefetches.
- Result items: `title`, `source_name`, `page`, `chunk_index`, `text`, `score`, `doc_id`.
- Internal REST route `POST /api/search` used by the dashboard playground and tests.

## Acceptance criteria

- [ ] A paraphrase query finds its passage (dense path works).
- [ ] An exact code such as an account number finds its passage (sparse path works).
- [ ] `getUserById` and "user by id" both find the same code chunk.
- [ ] `must_contain` with a token in no chunk returns an empty list, not an error.
- [ ] p95 latency under 1 second with ~30k chunks on the target VPS.

## Knowledge basis

- [[decisions/hybrid-dense-sparse-rrf]] - prefetch + RRF, numbers.
- [[concepts/qdrant-hybrid-search]] - Query API shape.
- [[patterns/exact-match-full-text-filter]] - `must_contain`.
- [[patterns/identifier-splitting-at-ingest]] - query-side splitting.

## Related pages

- [[tasks/backlog]]
