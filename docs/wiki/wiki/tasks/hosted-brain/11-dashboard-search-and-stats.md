# KS-11 Dashboard Search Playground and Stats

**Summary**: Finish the dashboard with a search playground that shows exactly what agents get, plus a stats and health page.
**Phase**: 3 - Dashboard
**Status**: Todo
**Depends on**: [[tasks/hosted-brain/06-hybrid-search]], [[tasks/hosted-brain/10-dashboard-documents]]
**Last updated**: 2026-12-26

---

## Scope

- Search page: query box, category select, `must_contain` field; results show title, page, score, text with the matched words highlighted, and a link to the document page. Same function as the MCP tool.
- Toggle to view dense-only and sparse-only rankings next to the fused list (helps tune [[decisions/hybrid-dense-sparse-rrf]]).
- Stats page: document and chunk counts by category, queued/failed jobs, Qdrant collection size, model precision and load time, searches per day per token (from the request log).
- Health line in the header: Qdrant up, model loaded, worker alive.

## Acceptance criteria

- [ ] A playground search returns the same top results as `search_knowledge` for the same input.
- [ ] Dense-only / sparse-only / fused views render side by side.
- [ ] Stats numbers match a direct Qdrant count.
- [ ] Health line turns red when Qdrant is stopped.

## Knowledge basis

- [[decisions/hybrid-dense-sparse-rrf]] - fused vs single rankings.
- [[concepts/qdrant-hybrid-search]] - counts and payload.
- [[patterns/exact-match-full-text-filter]] - `must_contain` field.
- [[decisions/mcp-endpoint-auth-from-day-one]] - request log used for usage stats.

## Related pages

- [[tasks/backlog]]
