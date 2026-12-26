# Decision: Plain CPU VPS, 4 Cores, 8 GB RAM

**Summary**: Host everything on one VPS with 4 vCPU, 8 GB RAM, SSD and no GPU; move to 16 GB if a re-ranker or second model is added.
**Sources**: Design discussion on the user's call (2026-12-26); [[concepts/bge-m3-embedding-model]].
**Last updated**: 2026-12-26
**Status**: Proposed (2026-12-26)

---

## Decision

| Resource | Size | Reason |
| :--- | :--- | :--- |
| vCPU | 4 | Query encode well under a second; ingest parallel batches |
| RAM | 8 GB | BGE-M3 3 to 4 GB running + Qdrant (a few hundred MB of vectors) + app + OS |
| Disk | SSD, 40 GB+ (my pick) | Uploaded files (100 x up to 100 pages), Qdrant storage, snapshots |
| GPU | None | Query load from ~5 users is tiny; ingest can take hours in the background |

## Upgrade triggers

- Adding a re-ranker or a second model: 16 GB RAM.
- Ingest too slow for how often documents change: try fp16 / quantized ONNX first, then more cores.

## Related pages

- [[index]]
- [[decisions/index]]
- [[decisions/self-host-bge-m3-embeddings]]
- [[tasks/hosted-brain/02-infra-docker-compose]]
- [[tasks/hosted-brain/12-deployment-vps]]
