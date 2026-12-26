# Wiki Index

This index lists the maintained knowledge pages for this codebase.

## Patterns

### Implementation
- [[patterns/index]] - Implementation and architectural pattern pages.
- [[patterns/runtime-hook-injection]] - Multi-host environment fingerprinting and adaptive payload formatting for delivering prompt instructions across AI coding agents.
- [[patterns/lightweight-codebase-mapping]] - Zero-dependency, regex-based architecture summarizer that generates a compact, token-bounded directory index of top-level symbols on session start.
- [[patterns/ponytail-band-metrics-and-dashboard]] - Real-time session monitoring HUD and zero-dependency HTML dashboard tracking token spend, execution duration, and code reuse percentage.

### Hosted knowledge server (proposed)
- [[patterns/document-ingest-and-chunking]] - Accepted formats, parsing, ~512-token chunks and per-chunk metadata.
- [[patterns/identifier-splitting-at-ingest]] - Index code identifiers both whole and split into word parts.
- [[patterns/exact-match-full-text-filter]] - Qdrant full-text index as a hard filter for codes and exact names.
- [[patterns/remote-brain-in-max-modes]] - Config, prompt block and categories that connect max / ultra-max to the hosted server.

## Decisions

- [[decisions/index]] - Technical decisions recorded for the codebase.
- [[decisions/self-host-bge-m3-embeddings]] - Run BGE-M3 on the server instead of a hosted embedding API (proposed).
- [[decisions/hybrid-dense-sparse-rrf]] - Dense + sparse retrieval merged with reciprocal rank fusion (proposed).
- [[decisions/mcp-endpoint-auth-from-day-one]] - Per-user bearer tokens and TLS on the MCP endpoint from the first deploy (proposed).
- [[decisions/vps-sizing-cpu-only]] - One 4-core, 8 GB, no-GPU VPS; 16 GB if a re-ranker is added (proposed).
- [[decisions/background-ingest-jobs]] - Ingest in a background worker with visible job status (proposed).
- [[decisions/knowledge-server-stack]] - Python FastAPI service, SQLite, Qdrant and Caddy in Compose (proposed).

## Concepts

- [[concepts/index]] - Reusable domain and codebase concepts.
- [[concepts/get-ponytail-instructions]] - Universal prompt compiler bridging runtime hooks, editor plugins, and tests.
- [[concepts/mode-resolution-and-validation]] - Multi-tier mode validation and resolution hierarchy across environment variables, user config files, and host extensions.
- [[concepts/prompt-slicing-and-transformation]] - Line-by-line regex filtering mechanism tailoring system prompt intensity to the active mode while preserving invariant rules.
- [[concepts/brain-repository-and-max-modes]] - Hybrid markdown knowledge repository (`rules/`, `patterns/`, `architecture/`, `snippets/`, `configs/`) and `max` / `ultra-max` mode indexing.
- [[concepts/current-brain-limits]] - Measured limits of the local Brain that motivate the hosted server.
- [[concepts/hosted-knowledge-server]] - Overview of the hosted knowledge base: dashboard, ingest, BGE-M3, Qdrant, MCP.
- [[concepts/bge-m3-embedding-model]] - BGE-M3 outputs, size and resource estimates.
- [[concepts/qdrant-hybrid-search]] - Qdrant prefetch + fusion and the proposed collection layout.

## Tasks

- [[tasks/backlog]] - Living checklist of pending, in-progress, and done tasks for the project.
- Hosted knowledge server tasks KS-01 to KS-13 live in `tasks/hosted-brain/`, listed by phase in [[tasks/backlog]].
