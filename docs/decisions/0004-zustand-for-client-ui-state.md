# Keep client UI state in Zustand

Client-only UI state shared across components (e.g. open panels, selections, filters) lives in `zustand` stores. Server data stays in Server Components or SWR (see [0003](0003-swr-for-client-data.md)) and is never copied into a store, so there is one source of truth for every value.

## Considered options

- **React Context**: no dependency, but every consumer re-renders on any change and each piece of state needs its own provider.
