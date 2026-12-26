# Decisions

**Summary**: Index of explicit technical decisions recorded for the codebase.
**Sources**: Codebase analysis and raw sources.
**Last updated**: 2026-12-26

---

All decisions below were proposed on 2026-12-26 for the hosted knowledge server and are not yet built.

- [[decisions/self-host-bge-m3-embeddings]] - Run BGE-M3 on the server instead of a hosted embedding API.
- [[decisions/hybrid-dense-sparse-rrf]] - Dense + sparse retrieval merged with reciprocal rank fusion.
- [[decisions/mcp-endpoint-auth-from-day-one]] - Per-user bearer tokens and TLS on the MCP endpoint from the first deploy.
- [[decisions/vps-sizing-cpu-only]] - One 4-core, 8 GB, no-GPU VPS; 16 GB if a re-ranker is added.
- [[decisions/background-ingest-jobs]] - Ingest in a background worker with visible job status.
- [[decisions/knowledge-server-stack]] - Python FastAPI service, SQLite, Qdrant and Caddy in Compose.

## Related pages

- [[index]]
