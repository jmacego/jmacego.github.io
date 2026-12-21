# AGENTS.md

Single source of truth for agent and Copilot instructions in this repo.

## References
- Editorial work on posts and projects: follow `STYLE_GUIDE.md`.
- Paths, commands, hooks, and features: `README.md`.
- Front matter schema: `src/content.config.ts`.

## Project
- Astro static site on GitHub Pages. Content lives in `src/content/`.
- Do not edit generated output in `dist/`.

## Content
- Use YAML front matter in all Markdown files.
- Keep headings in Title Case and maintain proper hierarchy.
- Put `<!--more-->` after the opening paragraph of every post and project.
- Never use emoji in content, front matter, alt text, or filenames.
- Accessibility is a first-tier requirement. Use descriptive links.
- Give every image meaningful alt text and every control an aria label.
  No generic labels such as "image" or "photo".
- If unsure what an image shows, use AI tooling to identify it before writing alt text.

## Filenames and Permalinks
- Posts: `src/content/posts/YYYY-MM-DD-title.md`, kebab-case.
- A released or public post must use the dated filename. Never leave `DRAFT-` in it.
- Projects: `src/content/projects/kebab-case.md`, no date prefix.
- Filenames set permalinks. Keep them stable; if a slug must change, add a redirect.

## Talks
- `/talks/` is unlisted. Do not link it from the site nav. Keep `robots="noindex, nofollow"`,
  the `privatePathPrefixes` entry in `astro.config.mjs`, and the `public/robots.txt` disallow.
- Talks: `src/content/talks/YYYY-MM-DD-title.md`.
- Host decks in OneDrive (M365), one folder per talk: `OneDrive/JMacLabs/Talks/<slug>/`.
- `deck.embedUrl`: OneDrive Embed iframe `src`.
- `deck.shareUrl`: "Anyone with the link" share URL.
- `deck.downloadUrl`: the share URL with `download=1`.
- "Anyone with the link" URLs are unauthenticated. Treat deck content as public once an embed
  URL exists.
- `relatedPosts` entries are post slugs without the date prefix.

## Images
- Store images under `public/assets/images/` by topic (`posts/`, `projects/`).
- All new images go through the CMS asset workflow. Do not run local image tooling
  unless the user asks for a one-off repair.
- Before upload, the only allowed manual step is renaming the original to its canonical stem.
  Do not convert, resize, deduplicate, or otherwise alter it.
- Originals have no dimension suffix: `my-image.png`, not `my-image-1536x1024.png`.
- Reference the CMS-generated web rendition, including dimensions, in `image.src` and body
  content (e.g. `/assets/images/my-image-1536x1024.png`). Never reference `image-originals/`.
- The CMS owns `public/assets/images/`, `image-originals/`, `public/assets/images/thumbnails/`,
  and `public/assets/images/image-assets.json`. Do not move assets between them, edit
  `image-assets.json`, or run `public/assets/images/resizer.sh`.
- If an image task does not clearly fit the CMS flow, stop and verify before touching files.
- Hero images: front matter `image`, `src` an absolute `/assets/images/...` path.
  Use `credit` and `creditUrl` for third-party images.
- Inline images, in order of preference: Markdown; `<img>` when width or layout control is
  needed; `<figure class="inline-photo inline-photo-right">` (or `inline-photo-left`) with
  `<figcaption>` for captioned floats.
- Larger floats: add `post-image-medium` (min(350px, 47%)) or `post-image-large` (min(420px, 50%))
  to a `<figure class="post-image post-image-inline post-image-right">` (or `-left`). Phones stay full width.

## Editing
- Do not commit large or unoptimized binaries.
- Prefer Markdown over HTML unless needed for layout control.
- Keep HTML/CSS changes minimal and accessibility-focused.

## Instruction Sources
- Copilot instructions should reference this file.
- Remove duplicate or legacy instruction files.
