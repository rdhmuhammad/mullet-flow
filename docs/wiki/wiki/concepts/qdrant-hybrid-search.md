# Qdrant Hybrid Search

**Summary**: How Qdrant combines a dense and a sparse retriever in one query (prefetch + fusion), and the collection layout proposed for the hosted knowledge server.
**Sources**: Qdrant docs "Hybrid and Multi-Stage Queries" (https://qdrant.tech/documentation/search/hybrid-queries/, read 2026-12-26); design discussion on the user's call (2026-12-26).
**Last updated**: 2026-12-26

---

## Facts from the Qdrant docs

- The Query API's `prefetch` runs sub-queries first; the main `query` then works on their results.
- Fusion options: `rrf` (reciprocal rank fusion, ranks by position in each list) and `dbsf` (normalizes scores then sums). RRF is the docs' safe default; weighted RRF exists in newer versions.
- RRF's constant `k` is configurable from v1.16.0 (default 2).
- Text fields with a full-text index can be used for BM25-style queries and for filtering.

Minimal hybrid query shape:

```json
{
  "prefetch": [
    { "query": {"indices": [12, 873], "values": [0.4, 0.2]}, "using": "sparse", "limit": 40 },
    { "query": [0.01, 0.45, "..."], "using": "dense", "limit": 40 }
  ],
  "query": { "fusion": "rrf" },
  "limit": 10
}
```

## Proposed collection layout (my pick)

One collection `knowledge_chunks`:

| Part | Setting |
| :--- | :--- |
| Named dense vector `dense` | size 1024, distance Cosine, on-disk false (fits RAM) |
| Named sparse vector `sparse` | BGE-M3 lexical weights |
| Payload `doc_id` | keyword index |
| Payload `category` | keyword index (see [[patterns/remote-brain-in-max-modes]]) |
| Payload `title`, `source_name`, `page`, `chunk_index` | stored, not indexed |
| Payload `text` | full-text index (exact-match filter, [[patterns/exact-match-full-text-filter]]) |
| Payload `identifiers` | keyword index of split code identifiers ([[patterns/identifier-splitting-at-ingest]]) |

Documents themselves (file, status, uploader) live in a small SQL table, not in Qdrant ([[decisions/knowledge-server-stack]]).

## Related pages

- [[index]]
- [[concepts/index]]
- [[decisions/hybrid-dense-sparse-rrf]]
- [[concepts/bge-m3-embedding-model]]
- [[tasks/hosted-brain/03-qdrant-collections]]
- [[tasks/hosted-brain/06-hybrid-search]]
