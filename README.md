# TechCLE Conference

A bilingual Astro landing page for a technology and Chinese-language education conference. Published conference content can be managed in Sanity; without Sanity credentials, the site uses its included sample content and runs locally.

The included conference details and `hello@example.com` contact are placeholders; replace them before launch.

## Get started

```sh
npm install
npm run dev
```

The site is available at `http://localhost:4321`.

## Connect Sanity

1. Create a Sanity project and copy `.env.example` to `.env`.
2. Set `SANITY_PROJECT_ID` to the project ID and `SANITY_DATASET` to a published dataset (usually `production`).
3. Run `npm run sanity:dev` to open Sanity Studio, create a **Conference** document, and publish it.
4. Restart Astro. The page reads the latest published Conference document at build time.

The public, read-only Sanity client does not require an API token. Never put a Sanity write token in a `PUBLIC_` variable or commit credentials.

## Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Astro development server |
| `npm run build` | Build the static site |
| `npm run preview` | Preview the production build |
| `npm run sanity:dev` | Start the Sanity Studio |

## Deploy to GitHub Pages

The GitHub Actions workflow builds and publishes the static site on pushes to `main` and the current feature branch. Astro is configured for the repository path, so the public URL is `https://eddiefantest.github.io/astro_sanity_website/`. The deployment does not require Sanity credentials; it publishes the sample content when no public Sanity project is configured.
