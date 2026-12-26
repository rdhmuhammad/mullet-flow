# KS-09 Dashboard Sign-in, Users and MCP Tokens

**Summary**: Dashboard login for about five users, user management for the admin, and self-service MCP token creation and revocation.
**Phase**: 3 - Dashboard
**Status**: Todo
**Depends on**: [[tasks/hosted-brain/02-infra-docker-compose]]
**Last updated**: 2026-12-26

---

## Scope

- `users` table (username, password hash with argon2 or bcrypt, role admin/member, created_at, disabled).
- First-run admin from `ADMIN_USERNAME` / `ADMIN_PASSWORD`; the env password is ignored once a user exists.
- Login / logout with signed session cookie (HttpOnly, Secure, SameSite=Lax), CSRF token on every form.
- Admin page: add, disable, reset password.
- Tokens page: each user creates named MCP tokens, sees the value once, lists them with last-used time, revokes them. Admin can revoke anyone's.

## Acceptance criteria

- [ ] Wrong password 5 times in a minute slows further tries (my pick: 30-second lock).
- [ ] A token is shown once and stored only as a hash.
- [ ] Revoking a token makes the next MCP call fail with 401.
- [ ] A member cannot open admin pages (403).

## Knowledge basis

- [[decisions/mcp-endpoint-auth-from-day-one]] - per-user tokens, sessions.
- [[decisions/knowledge-server-stack]] - SQLite, server-rendered pages.
- [[concepts/hosted-knowledge-server]] - about 5 users.

## Related pages

- [[tasks/backlog]]
