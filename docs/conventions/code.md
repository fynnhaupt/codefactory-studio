# Code

- Format with Prettier: single quotes, semicolons, no trailing commas, 100 columns (`pnpm format:fix`).
- Import with the `@/` alias (e.g. `import { env } from '@/env'`).
- Use an installed dependency before adding a new one.
- Before touching data fetching or links, read `01-app/01-getting-started/08-caching.md` and `01-app/02-guides/adopting-partial-prefetching.md` in `node_modules/next/dist/docs/` (`cacheComponents` and `partialPrefetching` are on).
- Put shared static data in `lib/config/<name>.ts` and pure functions in `lib/helpers/<name>.ts`, one helper per file with its `.test.ts` next to it.
- Start boolean names with `is` or `has` (e.g. `isPopular`, `isSamePathname`). Give optional boolean props a default when destructuring (e.g. `isPopular = false`).
- Spell names out and pair related ones (e.g. `newUrl` / `currentUrl`). Only `e` (events) is abbreviated.
- Return early with guard clauses instead of nesting `if`/`else`. Keep a one-statement guard on one line (e.g. `if (!ref) return;`).
- Separate logical steps in a function, and sibling JSX blocks, with one blank line.
- When a tool would load env vars through its own importer like `dotenv`, import `env.ts` (dotenv-load) instead; never import `dotenv`.
- Put all UI text in `messages/<locale>.json` and render it through `next-intl`; never hardcode user-facing strings in JSX (see [0002](../decisions/0002-next-intl-from-the-start.md)).
- Put client UI state in a Zustand store in `stores/<name>.ts`, one store per file, exporting a `use<Name>Store` hook (e.g. `stores/sidebar.ts` → `useSidebarStore`); never put server data in a store (see [0004](../decisions/0004-zustand-for-client-ui-state.md)).
