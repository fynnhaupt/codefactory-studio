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

## Project

CodeFactory Studio: a self-hosted TypeScript platform for orchestrating automated software factories through a dashboard. It turns plans into test-verified pull requests, reworks them on request, and runs every job in an isolated Docker sandbox. Shipped as a Docker image (`output: 'standalone'`). Open source under AGPL-3.0. Status: early WIP.

## Stack

pnpm, Node 26.

- Framework: `next` 16 (App Router, `cacheComponents` and `partialPrefetching` on), `react` / `react-dom` 19, TypeScript 5
- Styling: `tailwindcss` 4 (via `@tailwindcss/turbopack`), `shadcn` on `@base-ui/react`, `lucide-react`
- i18n: `next-intl`
- Auth: `better-auth` (Prisma adapter)
- Database: Prisma 7 on SQLite (`@prisma/adapter-better-sqlite3`), client generated to `generated/prisma/`
- Client data and state: `swr`, `zustand`
- Forms: `react-hook-form`, `zod`
- Unit tests: `vitest`, `jsdom`
- E2E tests: `@playwright/test`
- Tooling: `eslint` (`eslint-config-next`), `prettier` (`prettier-plugin-tailwindcss`), `husky`, `lint-staged`, `dotenv-load`
- Releases: `@changesets/cli`, `@changesets/changelog-github`

## Layout

- `app/[locale]/` — locale-prefixed pages and the root layout
- `app/api/auth/[...all]/` — Better Auth route handler
- `components/ui/` — shadcn components
- `lib/` — auth server/client, Prisma client, utilities (`lib/config/`, `lib/helpers/` per code conventions)
- `i18n/` — next-intl routing, navigation, and request config
- `messages/` — UI text per locale
- `prisma/` — schema and migrations
- `proxy.ts` — next-intl locale middleware
- `env.ts` — loads `.env` files via dotenv-load
- `tests/` — Playwright tests
- `docs/` — conventions, glossary, and decisions
- `.agents/skills/` — vendored agent skills (linked from `.claude/skills/`, pinned in `skills-lock.json`)

## Commands

| Command           | Purpose                              |
| ----------------- | ------------------------------------ |
| `pnpm dev`        | Dev server on port 3000              |
| `pnpm type-check` | TypeScript check                     |
| `pnpm lint`       | ESLint, zero warnings allowed        |
| `pnpm format:fix` | Prettier                             |
| `pnpm test`       | All tests                            |
| `pnpm test:unit`  | Vitest                               |
| `pnpm test:e2e`   | Playwright (starts dev on port 3100) |

A Husky pre-commit hook runs lint-staged.

## Conventions

- Before starting any work, read [docs/CONVENTIONS.md](docs/CONVENTIONS.md) and follow its pointers.
