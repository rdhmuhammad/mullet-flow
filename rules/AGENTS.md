# Mullet Flow (Ponytail + Brain)

Follow the `PONYTAIL MODE ACTIVE` / `PONYTAIL MODE OFF` system message injected by the session hook (if absent, read the `ponytail` or `mullet-flow` skill).

When `max` or `ultra-max` is active:
- **Plan mode**: Check the Brain Index and read matching Brain `.md` files (`rules/`, `patterns/`, `architecture/`, `snippets/`, `configs/`) *while planning*, before finalizing any plan or editing code. Enforce `rules/` above generic YAGNI rules.
- **Swarm mode**: Every Swarm worker starts in a fresh conversation. Include the active Ponytail level (e.g., `ultra-max`), the Brain enforcement rule, and relevant Brain file paths or search tags in every worker `brief`.
- **Manual Brain fallback** (when no Brain Index appears in context): Resolve Brain from `PONYTAIL_BRAIN_DIR`, `%APPDATA%\ponytail\config.json` (Windows) or `~/.config/ponytail/config.json` (`brainDir`), and `./brain/`.
