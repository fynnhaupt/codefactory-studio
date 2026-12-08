# Build forms with react-hook-form and zod

Dashboard forms use `react-hook-form` with `zod` schemas through `@hookform/resolvers`, because shadcn's form components are built on that stack and one zod schema can validate both in the browser and on the server.

## Considered options

- **Server Actions with `useActionState` only**: no client library, but no shared client-side validation and none of shadcn's form wiring.
- **TanStack Form**: comparable features, but shadcn's form components don't use it.
