# Current Brain Limits (Why a Hosted Brain)

**Summary**: Measured and code-read limits of the local markdown Brain that the hosted knowledge server is meant to fix or work around.
**Sources**: Claude Doc "Mullet-flow knowledge brain analysis" (2026-12-26, analysis of commit `233bc92`); `hooks/ponytail-brain.js`.
**Last updated**: 2026-12-26

---

Findings marked confirmed were reproduced with probes against the scanner; the rest come from reading the code.

## Retrieval

- **Search is metadata only**: `/ponytail brain search` lowercases the whole query and keeps notes whose path, title, tags or `when` contain it as one substring. It does not read bodies, split words or rank. "retry http" found nothing though both words were tags. (Confirmed.)
- **Matching is done by the model**: no code compares notes with the request; the model reads index lines and decides what to open.
- **Roll-up hides titles**: above 40 notes (`brainMaxDocs`), global folders with 3+ notes collapse to one line with the first 8 tags. (Confirmed.)
- **Notes are dropped past the budget**: in a 3,045-note probe, 840 notes had no index line at all. (Confirmed.)

## Prompt cost

- `brainChars` (4,000) only applies above 40 notes and never to local notes or always-on rules: 40 notes plus 5 always-on rules of 3 KB gave 25,443 characters (about 6,300 tokens). (Confirmed.)
- The Brain is re-sent every turn in OpenCode and Qoder and to every Claude subagent. (From code.)

## Silent skips

- Walk depth stops at 3 subfolder levels though docs say 4; symlinks / junctions skipped; only lowercase `.md`; YAML list `tags:` makes a note invalid. (All confirmed.)

## Reach

- The Brain lives on the user's own computer, so cloud coding sessions never see it.
- Static-rule agents (Windsurf, Kiro, Cline, Gemini CLI, Copilot instructions) never get the Brain. (From code.)

## What the hosted server changes

| Limit | Hosted server answer |
| :--- | :--- |
| Metadata-only search | Body text is chunked and searched with dense + sparse vectors ([[concepts/qdrant-hybrid-search]]) |
| Uncapped prompt size | Nothing is pasted up front; the agent pulls only top-k chunks on demand over MCP ([[decisions/mcp-endpoint-auth-from-day-one]]) |
| Local-only | One server reachable from any session with a token ([[concepts/hosted-knowledge-server]]) |
| Silent skips | Ingest records every failure as a job status visible in the dashboard ([[decisions/background-ingest-jobs]]) |

The local Brain stays as it is; fixing its own bugs is out of scope for this backlog.

## Related pages

- [[index]]
- [[concepts/index]]
- [[concepts/brain-repository-and-max-modes]]
- [[concepts/hosted-knowledge-server]]
