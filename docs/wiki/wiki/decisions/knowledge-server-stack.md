# Decision: Knowledge Server Stack and Layout

**Summary**: One Python service in a new knowledge-server/ folder, with Qdrant beside it in Docker Compose and a server-rendered dashboard.
**Sources**: My pick on 2026-12-26, nothing in the call fixed the stack; [[concepts/hosted-knowledge-server]].
**Last updated**: 2026-12-26
**Status**: Proposed (2026-12-26)

---

## Decision (all my picks, open to change)

| Concern | Choice | Why |
| :--- | :--- | :--- |
| Language | Python 3.12 | BGE-M3 tooling (FlagEmbedding / sentence-transformers / ONNX) and the official MCP Python SDK are Python |
| Web framework | FastAPI | One app serves REST, the MCP endpoint and the dashboard |
| Dashboard | Server-rendered Jinja templates + HTMX | No separate frontend build for 5 users |
| Metadata store | SQLite file on the volume | Documents, jobs, users, tokens; no extra service |
| Vector store | Qdrant container | [[concepts/qdrant-hybrid-search]] |
| Packaging | Docker Compose: `app`, `qdrant`, `caddy` | One command deploy on the VPS |
| Location | `knowledge-server/` in this repo | Keeps the Ponytail plugin package untouched (`package.json` `files` does not list it, so it is not published) |

## Consequences

- The Ponytail hooks stay zero-dependency Node; they only learn a URL and a token ([[patterns/remote-brain-in-max-modes]]).
- Python dependencies live only in `knowledge-server/`.

## Related pages

- [[index]]
- [[decisions/index]]
- [[tasks/hosted-brain/01-config-and-secrets]]
- [[tasks/hosted-brain/02-infra-docker-compose]]
