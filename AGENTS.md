# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Personal portfolio/blog site (Turkish content) for omerkutur.com, built from the Astro blog starter. Static output only — no server adapter, no tests, no linter configured.

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

- `npm run build` — static build to `dist/` (this is the only CI check; run it to validate changes)
- `npm run preview` — serve the built site
- `npx astro check` — type-check `.astro` files and content frontmatter (`@astrojs/check` is not installed; it may prompt to add it)

Requires Node >= 22.12 (CI uses Node 24).

## Deployment

Pushing to `main` deploys automatically to GitHub Pages via `.github/workflows/deploy.yml` (`npm ci` → `npm run build` → upload `dist/`). The custom domain comes from `public/CNAME`; `site` in `astro.config.mjs` must match it (used by sitemap/RSS/canonical URLs).

## Architecture

- **Content collections** (`src/content.config.ts`): `blog` and `projects`, both glob-loaded Markdown/MDX with Zod-validated frontmatter. `projects` adds optional `video`, `gallery` (array of images), and `link`. Frontmatter errors fail the build.
- **Images vs. videos**: `heroImage` and `gallery` entries are relative paths into `src/assets/` (e.g. `'../../assets/foo.jpg'`) processed by Astro's image pipeline. `video` is a public URL string like `/video/foo.mp4`, served from `public/video/`.
- **Routing**: `src/pages/blog/[...slug].astro` and `src/pages/projects/[...slug].astro` generate pages from collection entries via `getStaticPaths`. Both render through `src/layouts/BlogPost.astro`, whose props type is the blog schema extended with `video`; the projects page adds a gallery + lightbox (inline script) below the content.
- **Index pages** (`blog/index.astro`, `projects/index.astro`) sort entries by `pubDate` descending; the projects index shows an autoplaying video card when `video` is set, otherwise the hero image.
- **Shared bits**: site title/description in `src/consts.ts`; head/meta in `BaseHead.astro`; local Atkinson font registered via Astro's `fonts` config in `astro.config.mjs`; global styles in `src/styles/global.css`. `HomeBouncer.astro` is a custom floating "back home" button.
- `corner.astro` and `about.astro` are standalone pages using `Header`/`Footer`/`BaseHead` directly.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
