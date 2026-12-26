# Task Backlog

**Summary**: Living checklist of all pending, in-progress, and done tasks for the project. Maintained by the agent.
**Sources**: User requests and session work.
**Last updated**: 2026-12-26

---

## In Progress

## Todo

### Hosted knowledge server (proposed 2026-12-26)

Overview: [[concepts/hosted-knowledge-server]]. Each task page lists its acceptance criteria and links the wiki pages its facts come from.

**Phase 0 - Foundations**
- [ ] [[tasks/hosted-brain/01-config-and-secrets]] - KS-01 Every setting and secret, with an example env file.
- [ ] [[tasks/hosted-brain/02-infra-docker-compose]] - KS-02 App, Qdrant and TLS proxy in Docker Compose.

**Phase 1 - Core retrieval**
- [ ] [[tasks/hosted-brain/03-qdrant-collections]] - KS-03 Collection with dense + sparse vectors and payload indexes.
- [ ] [[tasks/hosted-brain/04-embedding-service]] - KS-04 BGE-M3 on CPU, measured memory and speed.
- [ ] [[tasks/hosted-brain/05-ingest-pipeline]] - KS-05 Background ingest for PDFs, Markdown, DOCX.
- [ ] [[tasks/hosted-brain/06-hybrid-search]] - KS-06 Dense + sparse with RRF, category and exact-match filters.

**Phase 2 - Agent access**
- [ ] [[tasks/hosted-brain/07-mcp-server-and-auth]] - KS-07 MCP tools with per-user bearer tokens.
- [ ] [[tasks/hosted-brain/08-ponytail-max-mode-integration]] - KS-08 Remote Brain block in max / ultra-max.

**Phase 3 - Dashboard**
- [ ] [[tasks/hosted-brain/09-dashboard-auth-and-users]] - KS-09 Sign-in, users and MCP tokens.
- [ ] [[tasks/hosted-brain/10-dashboard-documents]] - KS-10 Upload, list, re-index, delete with live status.
- [ ] [[tasks/hosted-brain/11-dashboard-search-and-stats]] - KS-11 Search playground, stats and health.

**Phase 4 - Ship**
- [ ] [[tasks/hosted-brain/12-deployment-vps]] - KS-12 VPS, TLS, backups and restore drill.
- [ ] [[tasks/hosted-brain/13-tests-and-retrieval-eval]] - KS-13 Tests and labelled retrieval eval (runs alongside every phase).

## Done

- [x] Add Brain markdown repository (`rules/`, `patterns/`, `architecture/`, `snippets/`, `configs/`), `max` and `ultra-max` modes, `/ponytail brain` subcommands, and `/ponytail-brain` skill.

---

## Related pages

- [[index]]
- [[log]]
