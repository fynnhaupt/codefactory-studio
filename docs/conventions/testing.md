# Testing

- Put unit tests next to the code as `*.test.ts(x)` (e.g. `lib/helpers/format-date.test.ts`).
- Put Playwright tests in `tests/`.
- Run `pnpm type-check`, `pnpm lint` and `pnpm test` before calling a change done.
- Run `pnpm test:e2e` without asking: it resets only the test database (`test.db`, via `prisma migrate reset --force`), never `dev.db`.
