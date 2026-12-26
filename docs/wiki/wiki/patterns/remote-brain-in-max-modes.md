# Remote Brain in `max` / `ultra-max` Modes

**Summary**: How the existing Ponytail Brain workflow learns about the hosted knowledge server: config keys, the extra prompt section in `max` / `ultra-max`, category mapping, and the fallback when the server is unreachable.
**Sources**: `hooks/ponytail-brain.js`, `hooks/ponytail-config.js`, `hooks/ponytail-instructions.js`, `skills/ponytail-brain/SKILL.md`; [[concepts/brain-repository-and-max-modes]]; design discussion on the user's call (2026-12-26).
**Last updated**: 2026-12-26
**Status**: Proposed (2026-12-26)

---

## Config (my pick)

- `config.json`: `remoteBrain: { "url": "https://kb.example.com/mcp", "name": "mullet-kb" }`, or env `PONYTAIL_REMOTE_BRAIN_URL`.
- Token only from env `PONYTAIL_REMOTE_BRAIN_TOKEN`, never written to `config.json` or the prompt.
- Read in `ponytail-config.js` next to `getBrainDir()`, same env-then-config order.

## Prompt section

When the mode is `max` or `ultra-max` and a remote Brain is configured, `buildBrainContext()` appends a short block (a few lines, counted against `brainChars`):

```
## Remote Brain (hosted knowledge server)
Call the MCP tool `search_knowledge` (server: mullet-kb) with a short keyword or question before planning work that touches project domain knowledge. Use `must_contain` for exact codes. Cite results as `Brain applied: remote:<title> p.<page>`.
```

No remote content is pasted up front; the agent pulls top chunks on demand, which keeps prompt cost flat ([[concepts/current-brain-limits]]).

## Categories

Server payload `category` reuses the five Brain folders (`rules`, `patterns`, `architecture`, `snippets`, `configs`) plus `references` for long reference documents such as accounting manuals (my pick: the sixth value exists because those PDFs fit none of the five). The search tool takes an optional `category` filter.

## Cloud sessions

Cloud sessions do not run the local hooks, so they connect to the MCP server directly with the token configured in that environment; the hook block only helps local agents know when to call it.

## Fallback

If the hook sees no URL, nothing changes. If the agent's MCP call fails, it continues with the local Brain and says so in its reply.

## Related pages

- [[index]]
- [[patterns/index]]
- [[concepts/hosted-knowledge-server]]
- [[tasks/hosted-brain/08-ponytail-max-mode-integration]]
