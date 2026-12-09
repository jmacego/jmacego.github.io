# jmaclabs

Astro static site for jmaclabs.com, hosted on GitHub Pages.

## Local Development
From the repo root:
- Install dependencies: `pnpm install`
- Run dev server: `pnpm dev`
- Build once: `pnpm build`
- Preview build: `pnpm preview`
- Validate: `./scripts/validate.sh`

## Validation Hooks
Set up local git hooks (once per clone): `./scripts/setup-githooks.sh`
- Pre-commit: `./scripts/validate.sh --quick`
- Pre-push: `./scripts/validate.sh`

## Content
- Posts: `src/content/posts/`
- Projects: `src/content/projects/`
- Layouts: `src/layouts/`
- Pages: `src/pages/`
- Use the excerpt separator `<!--more-->` in posts and projects.
- Editorial style: `STYLE_GUIDE.md`.

## Features
- Permalinks: `/blog/:title` and `/projects/:title`
- RSS feed: `/rss.xml`
- Sitemap: `/sitemap-index.xml`
- Google Analytics + cookie consent banner

## Assets
- Static files live in `public/`
- Images live under `public/assets/images/` and must be optimized before commit.
- Image handling follows the CMS asset workflow. Rename originals if needed, then use the CMS path; do not manually run local image tooling or reshuffle asset files.

## Agent Instructions
- See `AGENTS.md` for repo-specific rules.
