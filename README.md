<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://github.com/user-attachments/assets/26327420-f308-4e26-b0fb-fdc3c0498a03" />
    <source media="(prefers-color-scheme: light)" srcset="https://github.com/user-attachments/assets/93bfbfeb-af66-4007-9097-37748fea85d5" />
    <img width="340" alt="CodeFactory Logo" src="https://github.com/user-attachments/assets/dd75592b-0289-4382-998b-76904c0465b9">
  </picture>
</div>

# Studio

<div>
  <img src="https://img.shields.io/badge/Status-WIP-blue" alt="Status">
  <a href="https://github.com/fynnhaupt/codefactory-studio/actions/workflows/deploy.yaml">
    <img src="https://github.com/fynnhaupt/codefactory-studio/actions/workflows/deploy.yaml/badge.svg" alt="Deploy">
  </a>
  <a href="https://github.com/fynnhaupt/codefactory-studio/actions/workflows/audit.yaml">
    <img src="https://github.com/fynnhaupt/codefactory-studio/actions/workflows/audit.yaml/badge.svg" alt="Audit">
  </a>
</div>

## What is CodeFactory Studio?

A self-hosted typescript platform for orchestrating automated software factories through a unified dashboard:

1. **Plan to Pull Request**: Reacts to new plans and builds finished, test-verified Pull Requests ready for your review and merge.
2. **Rework on request**: When a rework is requested, picks up the existing Pull Request and applies the requested changes.
3. **Isolated Sandboxing**: Executes every job inside isolated sandboxes using your custom `docker` images.

CodeFactory Studio is completely **open-source** and **self-hosted** - designed to be fully customizable.

> [!TIP]
> We recommend [fynnhaupt/skills](https://github.com/fynnhaupt/skills), a set of skills tailored to CodeFactory Studio.

## Installation

### Docker

```sh
docker run -d --name codefactory-studio -p 3000:3000 \
  -v codefactory-data:/app/data \
  -e BETTER_AUTH_SECRET=some_secret \
  -e BETTER_AUTH_URL=https://your-domain.com \
  ghcr.io/fynnhaupt/codefactory-studio:latest
```

### Docker Compose

```yaml
services:
  codefactory-studio:
    image: ghcr.io/fynnhaupt/codefactory-studio:latest
    container_name: codefactory-studio
    restart: unless-stopped
    ports:
      - 3000:3000
    volumes:
      - codefactory-data:/app/data
    environment:
      BETTER_AUTH_SECRET: some_secret
      BETTER_AUTH_URL: https://your-domain.com

volumes:
  codefactory-data:
```

```sh
docker compose up -d
```

The dashboard is then available at [http://localhost:3000](http://localhost:3000).

Set `BETTER_AUTH_SECRET` to a random value (e.g. `openssl rand -base64 32`) and `BETTER_AUTH_URL` to the URL the dashboard is served from. The SQLite database is stored in the `/app/data` volume and migrated on every start. See [.env.example](.env.example) for all variables.

Tags: `latest` is the newest stable release, `rc` the newest pre-release, and `<major>.<minor>` or `<version>` pin a specific release.

## Development

Requires [Node.js](https://nodejs.org) 26 and [pnpm](https://pnpm.io).

```sh
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to see the dashboard.

| Command           | What it does                         |
| ----------------- | ------------------------------------ |
| `pnpm dev`        | Start the development server         |
| `pnpm build`      | Build for production                 |
| `pnpm start`      | Start the production build           |
| `pnpm type-check` | Check types with TypeScript          |
| `pnpm lint`       | Lint with ESLint                     |
| `pnpm format`     | Check formatting with Prettier       |
| `pnpm test`       | Run all tests                        |
| `pnpm test:unit`  | Run unit tests with Vitest           |
| `pnpm test:e2e`   | Run end-to-end tests with Playwright |

To build the Docker image locally:

```sh
docker build -t codefactory-studio .
```

Releases are managed with [Changesets](https://github.com/changesets/changesets): add one with `pnpm changeset` for every change that should land in a release.

## License

Released under the [AGPL-3.0 License](https://github.com/fynnhaupt/codefactory-studio/blob/main/LICENSE)
