# KS-02 Infrastructure with Docker Compose

**Summary**: Compose file that runs the app, Qdrant and a TLS reverse proxy with persistent volumes and health checks.
**Phase**: 0 - Foundations
**Status**: Todo
**Depends on**: [[tasks/hosted-brain/01-config-and-secrets]]
**Last updated**: 2026-12-26

---

## Scope

- `knowledge-server/docker-compose.yml` with services `app` (FastAPI + worker), `qdrant` (pinned version, 1.16 or newer for configurable RRF), `caddy` (automatic TLS).
- Volumes: `qdrant_storage`, `app_data` (SQLite, uploads, model cache).
- Qdrant not exposed publicly; only Caddy's 443 and 80 are published.
- Health checks: `GET /healthz` on app (checks Qdrant reachable and model loaded), Qdrant readiness.
- Memory limits that fit 8 GB: app 5 GB, qdrant 1.5 GB (my pick).
- Model weights cached in the volume so restarts do not re-download.

## Acceptance criteria

- [ ] `docker compose up -d` on a clean machine reaches healthy state.
- [ ] Restart keeps documents, vectors and users.
- [ ] Port scan from outside shows only 80 and 443.
- [ ] First start downloads BGE-M3 once; second start loads from cache.

## Knowledge basis

- [[decisions/knowledge-server-stack]] - services and layout.
- [[decisions/vps-sizing-cpu-only]] - memory budget.
- [[concepts/qdrant-hybrid-search]] - Qdrant version needs.
- [[decisions/mcp-endpoint-auth-from-day-one]] - TLS only.

## Related pages

- [[tasks/backlog]]
