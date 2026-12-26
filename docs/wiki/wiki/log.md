# Wiki Log

- 2026-11-02: Initialized LLM Wiki knowledge base structure in `docs/wiki`.
- 2026-11-02: Added concept page `get-ponytail-instructions` tracing cross-community connections from graph analysis.
- 2026-11-02: Added concept page `mode-resolution-and-validation` detailing mode normalization tiers and resolution fallback order.
- 2026-11-02: Added concept page `prompt-slicing-and-transformation` explaining dynamic SKILL.md parsing per mode level.
- 2026-11-02: Added pattern page `runtime-hook-injection` documenting host fingerprinting and output format adaptations across Cursor, Claude, Copilot, Codex, and Qoder.
- 2026-11-02: Added pattern page `lightweight-codebase-mapping` documenting zero-dependency symbol extraction and token budgeting in ponytail-map.js.
- 2026-11-02: Added pattern page `ponytail-band-metrics-and-dashboard` detailing lifecycle event hooks, code reuse detection, duplicate alerting, and self-contained HTML board rendering.

- 2026-11-02: Implemented Brain markdown repository (`hooks/ponytail-brain.js`), `max` and `ultra-max` runtime modes, `/ponytail brain [init|list|path]` subcommands, and `/ponytail-brain` skill; added concept page `brain-repository-and-max-modes`.
- 2026-11-02: Added Brain usage documentation and quick start to `README.md`; initialized global Brain repository folders and documentation in `%APPDATA%\ponytail\brain`.
- 2026-12-26: Planned the hosted knowledge server. Added concept pages `hosted-knowledge-server`, `current-brain-limits`, `bge-m3-embedding-model`, `qdrant-hybrid-search`; proposed decisions `self-host-bge-m3-embeddings`, `hybrid-dense-sparse-rrf`, `mcp-endpoint-auth-from-day-one`, `vps-sizing-cpu-only`, `background-ingest-jobs`, `knowledge-server-stack`; pattern pages `document-ingest-and-chunking`, `identifier-splitting-at-ingest`, `exact-match-full-text-filter`, `remote-brain-in-max-modes`; task pages KS-01 to KS-13 in `tasks/hosted-brain/`, each linking its knowledge basis; updated `tasks/backlog.md` and all indexes.
