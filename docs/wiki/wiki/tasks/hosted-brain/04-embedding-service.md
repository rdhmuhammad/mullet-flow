# KS-04 BGE-M3 Embedding Service

**Summary**: Load BGE-M3 once on CPU and expose encode functions returning dense and sparse vectors for documents and queries; measure real memory and speed.
**Phase**: 1 - Core retrieval
**Status**: Todo
**Depends on**: [[tasks/hosted-brain/01-config-and-secrets]]
**Last updated**: 2026-12-26

---

## Scope

- In-process module (not a separate service) that loads BGE-M3 at startup and offers `encode_documents(texts)` and `encode_query(text)` returning `{dense: float[1024], sparse: {indices, values}}`.
- Precision switch from `EMBED_PRECISION`: fp32 default; fp16 or int8 ONNX as options.
- Thread limit so a running ingest batch leaves CPU for queries.
- Benchmark script: load memory, peak memory, docs/sec for a 512-token batch, single-query latency on the target VPS; write the numbers back into [[concepts/bge-m3-embedding-model]].

## Acceptance criteria

- [ ] Dense output length is 1024 and sparse output is non-empty for a sample sentence.
- [ ] Same text gives the same vectors twice (deterministic).
- [ ] Single query encodes in under 1 second on 4 vCPU (measured, logged).
- [ ] Peak memory while ingesting stays under the app's 5 GB limit.
- [ ] Measured numbers recorded on the concept page.

## Knowledge basis

- [[concepts/bge-m3-embedding-model]] - outputs, size estimates.
- [[decisions/self-host-bge-m3-embeddings]] - why local.
- [[decisions/vps-sizing-cpu-only]] - CPU and RAM limits.

## Related pages

- [[tasks/backlog]]
