# KS-01 Configuration and Secrets

**Summary**: Define every setting the knowledge server and the Ponytail hooks read, with safe defaults and an example env file.
**Phase**: 0 - Foundations
**Status**: Todo
**Depends on**: none
**Last updated**: 2026-12-26

---

## Scope

- `knowledge-server/.env.example` with every key and a comment: `QDRANT_URL`, `QDRANT_COLLECTION=knowledge_chunks`, `EMBED_MODEL=BAAI/bge-m3`, `EMBED_DEVICE=cpu`, `EMBED_PRECISION=fp32|fp16|onnx-int8`, `EMBED_BATCH=16`, `CHUNK_TOKENS=512`, `CHUNK_OVERLAP=64`, `SEARCH_PREFETCH=40`, `SEARCH_LIMIT=10`, `UPLOAD_MAX_MB=50`, `DATA_DIR=/data`, `SESSION_SECRET`, `ADMIN_USERNAME`, `ADMIN_PASSWORD` (first run only), `RATE_LIMIT_PER_MIN=60`, `PUBLIC_BASE_URL`.
- One settings module that reads env once, validates types and fails fast with a clear message on a missing secret.
- Ponytail side: `remoteBrain.url` / `PONYTAIL_REMOTE_BRAIN_URL` and `PONYTAIL_REMOTE_BRAIN_TOKEN` documented (code lands in [[tasks/hosted-brain/08-ponytail-max-mode-integration]]).

## Acceptance criteria

- [ ] Starting with a missing `SESSION_SECRET` exits with one line naming the key.
- [ ] `.env` is git-ignored; `.env.example` holds no real secret.
- [ ] Every key above is used somewhere or removed.
- [ ] README section in `knowledge-server/` lists the keys.

## Picks made here

All key names and defaults are my picks from the pages below.

## Knowledge basis

- [[decisions/knowledge-server-stack]] - why Python, SQLite, Compose.
- [[decisions/self-host-bge-m3-embeddings]] - model and device settings.
- [[patterns/document-ingest-and-chunking]] - chunk sizes, upload limit.
- [[decisions/hybrid-dense-sparse-rrf]] - prefetch and limit numbers.
- [[decisions/mcp-endpoint-auth-from-day-one]] - rate limit, session secret.
- [[patterns/remote-brain-in-max-modes]] - Ponytail-side keys.

## Related pages

- [[tasks/backlog]]
