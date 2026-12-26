# BGE-M3 Embedding Model

**Summary**: BAAI's BGE-M3 produces a dense vector, sparse lexical weights and multi-vector (ColBERT) output from one model pass; it is the proposed embedding model for the hosted knowledge server.
**Sources**: BGE-M3 model card on Hugging Face (https://huggingface.co/BAAI/bge-m3, read 2026-12-26); design discussion on the user's call (2026-12-26).
**Last updated**: 2026-12-26

---

## Facts from the model card

| Property | Value |
| :--- | :--- |
| Max input length | 8,192 tokens |
| Dense vector | 1,024 dimensions |
| Sparse output | Yes, per-token lexical weights (BM25-like) |
| Multi-vector (ColBERT) | Yes |
| Languages | More than 100 |
| License | MIT |
| Recommended retrieval | Hybrid retrieval, optionally followed by a re-ranker |

## Size and resource estimates (from the design discussion, not measured)

- About 570M parameters (XLM-RoBERTa large backbone).
- Roughly 2 GB loaded in fp32, 3 to 4 GB while running batches; about half with fp16 or a quantized ONNX export.
- On a 4-core CPU: ingest of the whole library (~30k chunks) takes hours; a single query encodes in well under a second.
- Vectors for ~30k chunks: about 120 MB dense (30k x 1024 x 4 bytes) plus sparse, so a few hundred MB in Qdrant.

These must be measured in [[tasks/hosted-brain/04-embedding-service]] before sizing is final.

## How we use it

- **Dense** vector for meaning, **sparse** weights for exact words; both stored in Qdrant and merged at query time ([[decisions/hybrid-dense-sparse-rrf]]).
- ColBERT multi-vectors are not stored at first (my pick: they multiply storage and are only needed for re-ranking).
- One model for both ingest and query, so query and document vectors always match.

## Related pages

- [[index]]
- [[concepts/index]]
- [[decisions/self-host-bge-m3-embeddings]]
- [[decisions/vps-sizing-cpu-only]]
- [[concepts/qdrant-hybrid-search]]
