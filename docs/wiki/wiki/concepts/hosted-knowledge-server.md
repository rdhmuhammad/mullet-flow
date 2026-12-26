# Hosted Knowledge Server (Hosted Brain)

**Summary**: A server-hosted knowledge base that people manage from a web dashboard (upload PDFs and other documents) and that agents query over MCP, using Qdrant hybrid search and a self-hosted BGE-M3 embedding model. It extends the local Brain so cloud coding sessions can reach the same knowledge.
**Sources**: User's description on a voice call (2026-12-26); design discussion on the same call; [[concepts/current-brain-limits]].
**Last updated**: 2026-12-26
**Status**: Proposed (2026-12-26). Nothing is built yet.

---

## Why it exists

- The current Brain is a folder on the user's own computer (see [[concepts/brain-repository-and-max-modes]]). Cloud coding sessions (for example Claude's cloud sessions) run on another machine and cannot see it.
- Retrieval in the local Brain only matches titles, tags and paths, and the index stops scaling past about 40 notes (see [[concepts/current-brain-limits]]).
- The new knowledge is mostly long reference documents (accounting, business-model knowledge specific to the user's projects), not short notes.

## Expected size and users (from the user)

| Item | Value |
| :--- | :--- |
| Documents | About 100 |
| Pages per document | Roughly 50 to 100 |
| Users whose agents query it | About 5 |
| Estimated chunks | About 30,000 (100 docs x ~75 pages x ~4 chunks per page) |

## Components

1. **Web dashboard**: sign in, upload / list / delete / re-index documents, set a category, try a search, see stats. See [[tasks/hosted-brain/10-dashboard-documents]].
2. **Ingest pipeline**: parse, chunk, split identifiers, embed, upsert, run as background jobs. See [[patterns/document-ingest-and-chunking]] and [[decisions/background-ingest-jobs]].
3. **Embedding service**: BGE-M3 on CPU in the same server. See [[concepts/bge-m3-embedding-model]] and [[decisions/self-host-bge-m3-embeddings]].
4. **Vector store**: Qdrant with one dense and one sparse vector per chunk. See [[concepts/qdrant-hybrid-search]].
5. **Search API**: hybrid dense + sparse merged with reciprocal rank fusion, optional exact-match filter. See [[decisions/hybrid-dense-sparse-rrf]].
6. **MCP endpoint**: tools agents call with a keyword or question; authenticated from day one. See [[decisions/mcp-endpoint-auth-from-day-one]].
7. **Ponytail integration**: `max` / `ultra-max` modes tell the agent the remote Brain exists and how to call it. See [[patterns/remote-brain-in-max-modes]].

## Flow

```
dashboard upload -> job queue -> parse -> chunk -> identifier split -> BGE-M3 (dense + sparse) -> Qdrant
agent (MCP tool call) -> auth -> BGE-M3 encode query -> Qdrant prefetch dense + sparse -> RRF -> top chunks with source + page
```

## Related pages

- [[index]]
- [[concepts/index]]
- [[tasks/backlog]]
- [[decisions/vps-sizing-cpu-only]]
- [[decisions/knowledge-server-stack]]
