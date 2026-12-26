# Decision: Hybrid Dense + Sparse Search Merged with RRF

**Summary**: Every search runs a dense (meaning) and a sparse (exact words) retrieval in Qdrant and merges the two lists with reciprocal rank fusion.
**Sources**: Design discussion on the user's call (2026-12-26); Qdrant hybrid queries docs (read 2026-12-26); BGE-M3 model card.
**Last updated**: 2026-12-26
**Status**: Proposed (2026-12-26)

---

## Decision

- Store one dense and one sparse BGE-M3 vector per chunk ([[concepts/qdrant-hybrid-search]]).
- Query: prefetch top 40 from each, fuse with `rrf`, return top 10 (my pick for the numbers; tune with the eval set in [[tasks/hosted-brain/13-tests-and-retrieval-eval]]).
- Optional exact-match filter on the full-text index for error codes and identifiers ([[patterns/exact-match-full-text-filter]]).

## Why

- Dense vectors find paraphrases ("revenue recognition" vs "when to book income") but miss rare exact tokens.
- Sparse weights catch exact words, account codes and identifiers that dense vectors blur.
- RRF uses ranks, not raw scores, so the two retrievers need no score calibration; Qdrant's docs call it the safe default.
- BGE-M3 produces both outputs in one pass, so hybrid costs no second model.

## Alternatives considered

- Dense only: simpler, but weak on codes and names, which the user's accounting and code knowledge is full of.
- DBSF fusion: needs trustworthy raw scores; revisit after the eval set exists.
- Re-ranker stage: deferred; needs more RAM ([[decisions/vps-sizing-cpu-only]]).

## Related pages

- [[index]]
- [[decisions/index]]
- [[patterns/identifier-splitting-at-ingest]]
- [[tasks/hosted-brain/06-hybrid-search]]
