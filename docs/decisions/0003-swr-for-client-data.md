# Fetch client-side data with SWR

Data fetched in client components (live job and run status, and revalidation after mutations) goes through `swr`. It comes from the same team as Next.js and is lighter than TanStack Query, whose extra features the dashboard doesn't need. Server-side data stays in Server Components with `cacheComponents`.

## Considered options

- **TanStack Query**: more features (devtools, structured mutations, query cancellation) than the dashboard needs, and a larger API and bundle.
- **Server Components only**: no client library, but no polling or revalidation for status that changes while the page is open.
