# Decision: Self-host BGE-M3 Embeddings

**Summary**: Run BGE-M3 inside the knowledge server instead of calling a hosted embedding API such as Hugging Face Inference Providers.
**Sources**: Design discussion on the user's call (2026-12-26); Hugging Face Inference Providers pricing docs (https://huggingface.co/docs/inference-providers/pricing, read 2026-12-26).
**Last updated**: 2026-12-26
**Status**: Proposed (2026-12-26)

---

## Decision

Load BGE-M3 ([[concepts/bge-m3-embedding-model]]) in the server process and encode both documents and queries locally on CPU.

## Why

- **Cost**: Hugging Face's pricing docs say free accounts get no monthly Inference Providers credits; PRO gets $2.00 a month, then pay-as-you-go. For the `hf-inference` provider a request is billed as compute time x hardware price, so there is no fixed request count. A tracking site dates the free-credit removal to 2026-10-07; that date was not checked on Hugging Face's own pages.
- **It fits**: BGE-M3 runs on the planned 8 GB CPU server ([[decisions/vps-sizing-cpu-only]]) and costs nothing per query.
- **Privacy**: the documents are the user's own business knowledge; self-hosting keeps them off third-party APIs.
- **Consistency**: one model version for ingest and query, no API drift.

## Alternatives considered

- Hugging Face Inference Providers: rejected for cost and data leaving the server.
- A smaller model (for example a MiniLM-class model): cheaper, but loses the sparse output that hybrid search depends on.

## Consequences

- Full-library ingest takes hours on CPU, so ingest must run in the background ([[decisions/background-ingest-jobs]]).
- Adding a re-ranker later means moving to 16 GB RAM.

## Related pages

- [[index]]
- [[decisions/index]]
- [[tasks/hosted-brain/04-embedding-service]]
