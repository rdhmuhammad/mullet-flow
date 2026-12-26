# KS-13 Tests and Retrieval Evaluation

**Summary**: Unit and integration tests for the server, plus a small labelled query set that measures search quality and guards tuning changes.
**Phase**: Runs alongside every phase; final gate in 4 - Ship
**Status**: Todo
**Depends on**: each task adds its own tests here
**Last updated**: 2026-12-26

---

## Scope

- Unit: identifier splitter table, chunker (sizes, overlap, page numbers), settings validation, token hashing, rate limiter.
- Integration (Qdrant in Docker): ingest a fixture PDF, search it, re-index, delete; MCP tools with and without token.
- Retrieval eval: 30 to 50 real questions with the expected document and page, written by the user from their own library (my pick for size). Report recall@10 and MRR for dense-only, sparse-only and fused.
- Load smoke test: 5 concurrent clients x 20 searches during an ingest.
- CI job in `.github/workflows` running unit and integration tests for `knowledge-server/` only.

## Acceptance criteria

- [ ] `pytest` passes locally and in CI.
- [ ] Eval script prints recall@10 and MRR for all three modes; fused is not worse than the better single mode.
- [ ] Load test p95 under 1 second with ingest running.
- [ ] Existing `npm test` for the Ponytail plugin still passes.

## Knowledge basis

- [[decisions/hybrid-dense-sparse-rrf]] - what the eval compares.
- [[patterns/identifier-splitting-at-ingest]] - splitter self-check.
- [[patterns/document-ingest-and-chunking]] - chunker expectations.
- [[decisions/mcp-endpoint-auth-from-day-one]] - auth tests.
- [[decisions/background-ingest-jobs]] - searches stay fast during ingest.

## Related pages

- [[tasks/backlog]]
