# KS-12 Deployment to the VPS

**Summary**: Provision the 4-core / 8 GB VPS, deploy with Compose behind TLS, and set up backups, updates and a restore drill.
**Phase**: 4 - Ship
**Status**: Todo
**Depends on**: [[tasks/hosted-brain/02-infra-docker-compose]], phases 1 to 3
**Last updated**: 2026-12-26

---

## Scope

- Provision: Ubuntu LTS, SSH keys only, firewall allowing 22, 80, 443; unattended security updates.
- DNS name for `PUBLIC_BASE_URL`; Caddy gets the certificate.
- Deploy script: pull, `docker compose up -d --build`, wait for `/healthz`.
- Backups (my pick): nightly Qdrant snapshot + SQLite `.backup` + uploads folder, copied off the server, 14 days kept.
- Restore drill documented and done once.
- Basic monitoring: uptime check on `/healthz`, disk usage alert at 80%.

## Acceptance criteria

- [ ] `https://<host>/healthz` returns OK with a valid certificate.
- [ ] A cloud coding session connects to `/mcp` with a token and gets results.
- [ ] Restoring last night's backup on a fresh VPS brings back documents, vectors and users.
- [ ] Only ports 22, 80, 443 open.

## Knowledge basis

- [[decisions/vps-sizing-cpu-only]] - server size and upgrade triggers.
- [[decisions/mcp-endpoint-auth-from-day-one]] - TLS only.
- [[decisions/knowledge-server-stack]] - Compose services.
- [[concepts/hosted-knowledge-server]] - cloud sessions as the main client.

## Related pages

- [[tasks/backlog]]
