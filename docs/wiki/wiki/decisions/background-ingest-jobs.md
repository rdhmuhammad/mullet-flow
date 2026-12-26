# Decision: Ingest Runs as Background Jobs

**Summary**: Document parsing and embedding run in a background worker so uploads return at once and searches stay fast while ingest runs.
**Sources**: Design discussion on the user's call (2026-12-26).
**Last updated**: 2026-12-26
**Status**: Proposed (2026-12-26)

---

## Decision

- Upload stores the file and creates a job row with status `queued`; a worker moves it through `parsing`, `embedding`, `indexed` or `failed` (with the error message).
- One worker process with a small encode batch (my pick: batch 16, 2 threads) so search requests keep CPU headroom.
- Queue in the same SQLite database as document metadata (my pick: no Redis for 5 users).
- Re-index and delete are jobs too; delete removes all points with that `doc_id` from Qdrant.

## Why

- Full-library ingest takes hours on CPU ([[concepts/bge-m3-embedding-model]]); a request cannot wait that long.
- Visible job status replaces the local Brain's silent skips ([[concepts/current-brain-limits]]).

## Related pages

- [[index]]
- [[decisions/index]]
- [[patterns/document-ingest-and-chunking]]
- [[tasks/hosted-brain/05-ingest-pipeline]]
