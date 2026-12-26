# KS-08 Ponytail max / ultra-max Integration

**Summary**: Teach the Ponytail hooks and the ponytail-brain skill about the remote Brain so max and ultra-max sessions know when and how to call it.
**Phase**: 2 - Agent access
**Status**: Todo
**Depends on**: [[tasks/hosted-brain/07-mcp-server-and-auth]]
**Last updated**: 2026-12-26

---

## Scope

- `hooks/ponytail-config.js`: `getRemoteBrain()` reading `PONYTAIL_REMOTE_BRAIN_URL` then `config.json` `remoteBrain`.
- `hooks/ponytail-brain.js`: `buildBrainContext()` appends the short "Remote Brain" block when configured; counted against `brainChars`; token never printed.
- `/ponytail brain path` output also shows the remote URL (or "none").
- `skills/ponytail-brain/SKILL.md`: how to search the remote Brain, cite `remote:<title> p.<page>`, and that saving to remote goes through the dashboard.
- `rules/AGENTS.md` and the static rule copies get one line pointing to the MCP server for agents that cannot run hooks.
- Tests in `tests/brain.test.js`: block present only in max modes with a URL; absent otherwise; no token in output.

## Acceptance criteria

- [ ] With no URL configured, `buildBrainContext()` output is byte-identical to today.
- [ ] With a URL, `max` and `ultra-max` include the block; `full` and lower do not.
- [ ] `PONYTAIL_REMOTE_BRAIN_TOKEN` value never appears in any hook output (test).
- [ ] `npm test` passes.

## Knowledge basis

- [[patterns/remote-brain-in-max-modes]] - config keys, prompt block, categories, fallback.
- [[concepts/brain-repository-and-max-modes]] - existing Brain workflow and folders.
- [[concepts/get-ponytail-instructions]] - where the Brain is appended.
- [[concepts/current-brain-limits]] - prompt cost to keep flat.

## Related pages

- [[tasks/backlog]]
