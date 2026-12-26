# Decision: Authenticate the MCP Endpoint from Day One

**Summary**: The MCP endpoint and the dashboard require authentication from the first deploy; there is no open test phase.
**Sources**: Design discussion on the user's call (2026-12-26).
**Last updated**: 2026-12-26
**Status**: Proposed (2026-12-26)

---

## Decision

- Every MCP request carries a bearer token in the `Authorization` header. Each of the ~5 users gets their own token, created and revoked in the dashboard (my pick: random 32-byte tokens, stored hashed).
- The dashboard uses username + password sessions (my pick), separate from MCP tokens.
- TLS only; plain HTTP is redirected ([[tasks/hosted-brain/12-deployment-vps]]).
- Per-token rate limit (my pick: 60 searches a minute) and a request log with token id, tool and latency, never the token itself.

## Why

- The server holds private business knowledge and is reachable from the internet so cloud sessions can use it.
- Retro-fitting auth onto clients that already work breaks every configured agent; doing it first costs little.
- Per-user tokens let one leaked token be revoked without touching the others.

## Alternatives considered

- Full OAuth 2.1 flow from the MCP spec: more than 5 known users need now; bearer tokens work with Claude Code, Cursor and most MCP clients that accept custom headers. Revisit if a client requires OAuth.
- IP allow-list only: cloud sessions have changing IPs.

## Related pages

- [[index]]
- [[decisions/index]]
- [[tasks/hosted-brain/07-mcp-server-and-auth]]
- [[tasks/hosted-brain/09-dashboard-auth-and-users]]
