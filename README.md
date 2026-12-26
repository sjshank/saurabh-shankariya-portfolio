# saurabh-shankariya-portfolio

A static, data-driven portfolio for Saurabh Shankariya, built with Next.js and React. It presents frontend engineering experience, architecture case studies, technical expertise, career history, and an interactive simulated AI command palette.

The site has no backend API or database. Portfolio content is stored in validated JSON files and compiled into a static export.

## Highlights

- Static export with Next.js App Router
- Light, dark, and system themes
- JSON-driven profile, projects, expertise, experience, architecture diagrams, and assistant presets
- Zod validation at build and test time
- Interactive architecture map and project case-study drawers
- Responsive bento-style interface
- Keyboard-accessible command palette
- SEO metadata, structured person data, sitemap, robots file, and social preview image
- CSP and static security headers
- Unit, browser, accessibility, and Lighthouse quality gates
- Preview deployments and production promotion through Cloudflare Workers Static Assets

## Tech Stack

| Area            | Technology                                  |
| --------------- | ------------------------------------------- |
| UI              | React 19, Next.js 16 App Router, TypeScript |
| Styling         | Tailwind CSS 4                              |
| Components      | Radix Dialog and Tabs, Lucide icons         |
| Data validation | Zod 4                                       |
| Package manager | pnpm 12                                     |
| Unit testing    | Vitest, React Testing Library               |
| Browser testing | Playwright, axe                             |
| Performance     | Lighthouse CI                               |
| Deployment      | Cloudflare Workers Static Assets, Wrangler  |
| CI              | GitHub Actions                              |

## Requirements

- Node.js 24 or newer
- pnpm 12.31 or newer
- A modern browser
- Cloudflare account and API token for deployment

## Local Development

```bash
corepack enable
pnpm install
pnpm dev
```

Open `http://localhost:3000`.

## Production Build

```bash
pnpm build
pnpm preview
```

The build writes a static export to `out/`. The preview command serves that export locally through Wrangler at `http://localhost:4173`.

## Updating Portfolio Content

Edit the JSON files in `content/`:

| File                 | Purpose                                                                                   |
| -------------------- | ----------------------------------------------------------------------------------------- |
| `site.json`          | Site URL, title, description, theme, navigation, availability badge, and interface labels |
| `profile.json`       | Name, headline, avatar, contact details, links, metrics, education, and languages         |
| `architectures.json` | Architecture diagrams, nodes, connectors, and groups                                      |
| `expertise.json`     | Technical expertise domains and skills                                                    |
| `projects.json`      | Case studies, challenges, highlights, impacts, and technology tags                        |
| `experience.json`    | Career roles and timeline details                                                         |
| `assistant.json`     | Command-palette actions and simulated assistant answers                                   |

The files in `content/schemas/` provide editor autocomplete and documentation. Rebuild them after changing a Zod schema:

```bash
pnpm content:schema
```

Validate content and cross-file references:

```bash
pnpm content:validate
```

Before a production deploy, set `url` in `content/site.json` to the real public address and run:

```bash
pnpm content:validate --release
```

The placeholder `https://portfolio.example` intentionally fails the release check.

## Project Structure

```text
content/                    Editable JSON content and generated schemas
src/app/                    Next.js pages, layout, metadata, SEO, and 404
src/data/                   Content loading and cross-checking
src/domain/                 Zod schemas and inferred types
src/features/               Page sections and interactive features
src/shared/                 UI primitives, theme, state, hooks, and utilities
scripts/                    Content and post-build tools
e2e/                        Playwright and axe browser tests
.github/workflows/          CI, preview, deployment, and CodeQL
```

The architecture is a modular monolith: a single deployable Next.js application with isolated feature folders and explicit dependency boundaries.

## Quality Commands

```bash
# Content, lint, formatting, types, and unit tests
pnpm check

# Individual checks
pnpm content:validate
pnpm lint
pnpm format:check
pnpm typecheck
pnpm test
pnpm test:watch

# Build and browser checks
pnpm build
pnpm test:e2e
pnpm test:lighthouse
```

Browser tests use `out/` through the local Wrangler server. Run `pnpm build` before `pnpm test:e2e` if the export changed.

## Static Asset Configuration

`next.config.ts` enables `output: 'export'`, disables server image optimization, and uses the Tailwind Turbopack loader.

The build generates `out/` and then adds a per-page CSP meta policy. `public/_headers` supplies Cloudflare headers for static assets and shared response security settings.

## Cloudflare Deployment

Authenticate Wrangler:

```bash
pnpm exec wrangler login
```

Build and inspect the static assets:

```bash
pnpm build
pnpm exec wrangler deploy --dry-run
```

Deploy manually:

```bash
pnpm exec wrangler deploy
```

The Wrangler configuration is in `wrangler.jsonc` and serves `out/` with the exported 404 page.

## GitHub Actions

The CI workflow validates and builds the project on pull requests and pushes to `main`, runs unit and browser tests, and checks Lighthouse budgets.

Pull requests from repository branches create Cloudflare preview versions. Pushes to `main` upload and test a version, promote it to production, and roll back if production smoke tests fail.

Configure these GitHub settings:

- Repository variable: `CLOUDFLARE_ACCOUNT_ID`
- Repository secret: `CLOUDFLARE_API_TOKEN`
- GitHub environment: `production`

Grant the Cloudflare API token only the Worker and Static Assets permissions required for version uploads and deployments.

## Theme Support

The theme preference is stored in local storage. Supported choices are:

- `dark`
- `light`
- `system`

A pre-paint script applies the saved or system theme before React hydrates to reduce theme flashing.

## Git Hooks

Husky and lint-staged format and lint staged files before commits.

```bash
pnpm exec husky init
pnpm install
```

## Security and Privacy

- No backend API, database, cookies, analytics, or contact form
- Public email and phone values are visible in the JSON content and can be replaced or removed
- The `DP.jpeg` asset is public and should not contain location or private metadata
- Keep confidential client names and system details out of public content and commit history

## License

License details will be added before public distribution.
