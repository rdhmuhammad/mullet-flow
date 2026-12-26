# KS-07 MCP Server and Authentication

**Summary**: Expose search over MCP (streamable HTTP) with per-user bearer tokens, rate limiting and a request log.
**Phase**: 2 - Agent access
**Status**: Todo
**Depends on**: [[tasks/hosted-brain/06-hybrid-search]], [[tasks/hosted-brain/09-dashboard-auth-and-users]] (token table)
**Last updated**: 2026-12-26

---

## Scope

- MCP endpoint at `/mcp` using the official MCP Python SDK, streamable HTTP transport.
- Tools:
  - `search_knowledge(query, category?, must_contain?, limit?)` -> top chunks with title, page, text.
  - `get_chunk_context(doc_id, chunk_index, radius=1)` -> neighbouring chunks for more context.
  - `list_documents(category?)` -> titles, categories, page counts.
- Auth middleware: `Authorization: Bearer <token>`, compared against hashed tokens; 401 without detail on failure.
- Rate limit per token; request log (token id, tool, latency, result count).
- Tool descriptions tell agents when to use `must_contain`.
- Client setup snippets for Claude Code (`claude mcp add --transport http ... --header`), Cursor and a cloud session environment.

## Acceptance criteria

- [ ] No token or a revoked token gets 401 on every tool.
- [ ] Claude Code connects with the snippet and gets results from `search_knowledge`.
- [ ] Exceeding the rate limit returns 429 and recovers after a minute.
- [ ] Log lines never contain the token or full query text beyond 200 characters (my pick).

## Knowledge basis

- [[decisions/mcp-endpoint-auth-from-day-one]] - bearer tokens, TLS, rate limit.
- [[concepts/hosted-knowledge-server]] - why agents need remote access.
- [[concepts/current-brain-limits]] - on-demand pull instead of prompt paste.
- [[decisions/hybrid-dense-sparse-rrf]] - what search returns.

## Related pages

- [[tasks/backlog]]
