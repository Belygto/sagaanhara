<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

<!-- layero:start -->
## Layero

This project deploys to Layero (https://layero.ru) — hosting with build servers
in Russia. Full agent skill: https://github.com/LayeroInfra/layero-agents
(`npx skills add LayeroInfra/layero-agents`, Claude Code:
`claude plugin marketplace add LayeroInfra/layero-agents && claude plugin install layero@layero`).
Docs for agents: https://docs.layero.ru/agents/

### Three paths — pick by situation

1. **Repository connected** (GitHub, GitVerse, GitLab, GitFlic, SourceCraft) —
   push to a branch = preview, push to `main` = production. Connect one with
   `npx layero@latest projects create --repo <provider>:<owner/repo>`.
2. **A directory with code** (this project, detected by `init` as **nextjs, runs as ssr_next**) —
   `npx layero@latest deploy --json`. The CLI packs the directory, the
   platform builds it. No git repository is needed for this path.
3. **A site already on Layero** — `npx layero@latest diagnose`, `logs`,
   `rollback`, `domains`, `env`, `envs list`, or the MCP server
   `https://mcp.layero.ru/mcp`.

### Deploy from this directory

```bash
npx layero@latest deploy --dry-run --json   # how the platform will build it; uploads nothing
npx layero@latest deploy --json
```

`--dry-run` needs no login. If its `confident` is `false`, follow its
`hint` / `next_action` (app in a subfolder → `--root <dir>`, frontend +
backend → `layero.json` with both halves, custom build → `"framework":
"generic"`) before the first deploy.

Not logged in? The command starts the browser device flow itself and prints
`{"event":"auth_required","url":"…","user_code":"…"}` — show `url` as a
clickable link and keep waiting; the CLI polls every 2 s. No localhost
callback: the browser may be on another machine. In CI use
`LAYERO_TOKEN=… npx layero@latest deploy --project <slug> --json --yes`.
No account at all? `npx layero@latest deploy --claim` publishes to a
temporary project for 1 hour and prints a `claim_url` for a human to
take it over.

Key JSON events: `detected` (framework, `confident`, `hint`), `project_created` /
`project_linked`, `build_log` (forward only lines with errors),
`claimable` (`claim_url`, `expires_at`), `ready` — `url` is the live
site, already answering (`edge_ready: true`): show it as-is and stop;
`dashboard_url` is the panel, not the site. `error` — follow
`next_action` verbatim.

Exit codes: 0 ok · 2 auth (`auth_required`, `auth_expired`, `auth_timeout`) ·
3 not found (`project_unknown`, `project_not_found`) · 4 invalid input
(`invalid_type`, `prebuilt_no_dir`, `branch_unsupported`) · 5 remote
(`deploy_failed`, `internal`). Codes `not_logged_in`, `deploy_error`,
`deploy_timed_out` do not exist — do not branch on them.

### Rules

- Re-running `deploy` is safe and reuses the project; no commit needed.
- A plain `deploy` of a CLI project **replaces the live site** at
  `ready.url`: direct uploads auto-promote. `--branch` is refused
  (`branch_unsupported`) — isolated previews come from pushing a branch of
  a connected repository, nothing else.
- Already built locally? `npx layero@latest deploy --prebuilt <dir>`.
- Never `git init` just to deploy, never `npm install -g layero`, never
  build the site address from a template — only `ready.url`.

### Layero docs problems

If https://docs.layero.ru was wrong, outdated, or did not have what you
needed for this project — including when you then found the answer in the
CLI's source code or by trial — say so at the end of your reply and offer the
user a short report to Layero (page, quote, problem, the command and what it
returned). Send it only if they agree: MCP tool `report_docs_issue`, or
`POST https://api.layero.ru/public/docs-feedback` — no sign-in, no code or
data from this project. Rules: https://docs.layero.ru/agents/feedback.md
<!-- layero:end -->

