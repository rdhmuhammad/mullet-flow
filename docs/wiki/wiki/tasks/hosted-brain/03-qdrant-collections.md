# KS-03 Qdrant Collection and Indexes

**Summary**: Create the knowledge_chunks collection with dense and sparse vectors and the payload indexes search needs, idempotently at startup.
**Phase**: 1 - Core retrieval
**Status**: Todo
**Depends on**: [[tasks/hosted-brain/02-infra-docker-compose]]
**Last updated**: 2026-12-26

---

## Scope

- On app start, create `knowledge_chunks` if missing: named vectors `dense` (1024, Cosine) and `sparse` (sparse vector config).
- Payload indexes: `doc_id` keyword, `category` keyword, `identifiers` keyword, `text` full-text (word tokenizer, lowercase).
- If the collection exists with a different vector size, refuse to start with a clear message (no silent recreate).
- Helper to delete all points for a `doc_id`.

## Acceptance criteria

- [ ] Fresh start creates the collection and all four indexes; second start changes nothing.
- [ ] Wrong existing dimension stops startup with a message naming both sizes.
- [ ] Delete-by-`doc_id` removes every point of that document and nothing else (test).

## Knowledge basis

- [[concepts/qdrant-hybrid-search]] - collection layout.
- [[concepts/bge-m3-embedding-model]] - 1024-dim dense, sparse output.
- [[patterns/exact-match-full-text-filter]] - full-text index on `text`.
- [[patterns/identifier-splitting-at-ingest]] - `identifiers` index.

## Related pages

- [[tasks/backlog]]
