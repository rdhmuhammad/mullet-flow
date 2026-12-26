# Concepts

**Summary**: Index of reusable domain and codebase concepts.
**Sources**: Codebase analysis and raw sources.
**Last updated**: 2026-12-26

---

- [[concepts/get-ponytail-instructions]] - Central prompt compilation function connecting runtime hooks, editor plugins, and tests.
- [[concepts/mode-resolution-and-validation]] - Multi-tier mode validation and resolution hierarchy across environment variables, user config files, and host extensions.
- [[concepts/prompt-slicing-and-transformation]] - Line-by-line regex filtering mechanism tailoring system prompt intensity to the active mode while preserving invariant rules.
- [[concepts/brain-repository-and-max-modes]] - Hybrid markdown knowledge repository (`rules/`, `patterns/`, `architecture/`, `snippets/`, `configs/`) and `max` / `ultra-max` mode indexing.
- [[concepts/current-brain-limits]] - Measured limits of the local Brain that motivate the hosted server.
- [[concepts/hosted-knowledge-server]] - Overview of the hosted knowledge base: dashboard, ingest, BGE-M3, Qdrant, MCP.
- [[concepts/bge-m3-embedding-model]] - BGE-M3 outputs, size and resource estimates.
- [[concepts/qdrant-hybrid-search]] - Qdrant prefetch + fusion and the proposed collection layout.

## Related pages

- [[index]]
