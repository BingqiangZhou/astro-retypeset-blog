# AGENTS.md

Guidance for AI agents working in a blog repository built with the **retypeset-zh** theme.

## Overview

Single-language (`zh-CN`) static blog built on **Astro 7**, customized from
**astro-theme-retypeset**. Package manager is **pnpm v10.33.0**; CI uses Node LTS (`lts/*`).
Path alias `@/*` → `src/*`.

Key Astro 7 configuration notes:
- Markdown plugins are registered through `processor: unified({...})` from
  `@astrojs/markdown-remark`.
- `compressHTML: true` is pinned to preserve CJK inline whitespace behavior.
- `astro.config.ts` scrubs any machine-level `BASE_URL` env var before Vite reads it.
- `trailingSlash: 'always'` is deliberate; do not change it.
- `katex` stays on `0.16.x` (`rehype-katex@7` peer) and `typescript` on `6.0.x`.

## Commands

```bash
pnpm dev              # astro check + dev server (type errors block startup)
pnpm build            # astro check + astro build
pnpm preview          # preview production build locally (includes Pagefind index)
pnpm new-post <name>  # scaffold a post in src/content/posts/ (supports --category / --tag / --collection)
pnpm format-posts     # fix CJK punctuation/spacing across src/content/**/*.md
pnpm optimize-images  # smart hybrid WebP optimizer for public/assets/images/
pnpm check:posts      # audit taxonomy, description/H1, internal links, images, CJK bold traps (--strict / --orphans)
pnpm lint             # ESLint (antfu config with Astro + UnoCSS)
pnpm lint:fix         # ESLint with auto-fix
```

Both `pnpm dev` and `pnpm build` run `astro check`. A pre-commit hook runs
`eslint --fix` (via `lint-staged`) on `*.{js,mjs,ts,astro}`.

## Architecture

- `src/config.ts` — site metadata, oklch light/dark colors, global toggles, SEO verification, footer.
- `src/taxonomy.ts` — single source of truth for controlled `category` values, recommended `CORE_TAGS` (with descriptions), disallowed format tags, and spelling hints, shared by schema, UI, `check-posts.ts`, and `new-post.ts`.
- `src/content.config.ts` — Zod schemas for `posts`, `collections`, and `about`.
- `astro.config.ts` — UnoCSS (Wind3), Sitemap, Pagefind, Shiki, and Remark/Rehype pipeline.
- `src/ui.ts` — all Chinese UI strings.
- `src/pages/index.astro` — server-renders the first 30 regular posts (`HOME_INITIAL`) in a vertical ink-spine timeline and streams remaining batches (`HOME_CHUNK = 30`) directly from the shared `/search-index.json` via `HomeInfiniteList.astro` (with `sessionStorage` + in-memory cache restoration on Back navigation).
- `src/pages/search-index.json.ts` — unified dictionary-and-tuple static metadata index shared in-memory across homepage infinite scroll & writing calendar (`TimelineCalendar.astro`), `/search/` single-DOM responsive facet filtering & lazy long-tail tag hydration (SSR first 12 posts via `SEARCH_PAGE_SIZE`; Pagefind WASM loads on demand only when a keyword query is entered), and `/tags/[tag]/` core topic hub chunked scrolling (SSR first 30 posts via `TAG_PAGE_SIZE`, built strictly for `CORE_TAGS`; divergent tags route to `/search/?tag=<tag>` via `getTagHref()`).
- `src/utils/knowledge-graph.ts` & `src/components/Widgets/RelatedAndBacklinks.astro` — zero-JS build-time inbound backlinks and IDF-weighted related posts rendered on every article page.
- `src/pages/llms.txt.ts` & `src/pages/posts/[slug].md.ts` — Agent-native `/llms.txt` site map and clean raw Markdown twin per post, paired with `<link rel="alternate" type="text/markdown">` and one-click「复制 Markdown」.
- `src/layouts/Layout.astro` — gates `ImageZoom` / `CodeCopyButton` behind `hasProse` and `MediaEmbed` behind build-time `hasMermaid`.
- `src/scripts/` & `src/utils/post-card.ts` — modular client controllers (`search-controller.ts`, `tag-page.ts`) and shared ink-spine post card builder.
- `src/pages/og/[...image].ts` — generates 8-bit palette PNG Open Graph cards (~75% smaller) with hash-based disk caching under `.astro/og-cache/`.
- `src/utils/sticky-ui.ts` — shared client-side helpers for directional sticky-bar slots, `O(log N)` scroll-spy lookup, side-rail auto-scroll, local read tracking, long-form reading position resume, and dialog focus management.
- **Do not add `transition:name` to list items (`PostItem.astro` / `PostList.astro`) or post titles/dates**:
  Astro inlines one ~2 KB `<style>` block per named element (bloating list HTML) and bitmap morphing distorts multi-line CJK titles. Page navigations use a single crisp `160ms` `root` View Transition (`src/styles/transition.css`), paired with `'hover'` prefetch and a lightweight `pointerdown` prefetch listener in `src/layouts/Layout.astro`.

## Content conventions

- **Posts (`src/content/posts/*.md`)**:
  - Required frontmatter: `title`, `published` (`YYYY-MM-DD`), `description` (`1~300` chars, plain text), `category` (enum from `POST_CATEGORIES` in `src/taxonomy.ts`), `tags` (non-empty string array; freely mix core topics and open divergent tags).
  - Optional frontmatter: `updated`, `collection`, `collectionOrder`, `draft`, `pin` (`0-99`), `toc`, `abbrlink` (lowercase alphanumeric + hyphens).
  - Do not put an H1 (`# title`) in the post body; frontmatter `title` renders as `<h1>`.
- **Collections (`src/content/collections/<slug>.md`)**:
  - Filename slug must match `/^[a-z0-9-]+$/`.
  - Frontmatter: `title`, `description`, `status` (`ongoing` | `completed`), `sort` (`asc` | `desc`), `numbered`, `startFromZero`, `pin`.
  - Posts referencing a non-existent collection will fail the build intentionally.
- **About (`src/content/about/about.md`)**:
  - Optional frontmatter: `lead` (opening statement) and `motto` (italic epigraph). Mailto links in the body are automatically enhanced with a one-click copy button.
- **Images**: Store static post images under `public/assets/images/` (hybrid WebP recommended — run `pnpm optimize-images` to keep crisp screenshots lossless and encode photos/illustrations at `q=85`).
  `src/plugins/rehype-image-processor.mjs` injects intrinsic `width`/`height`, `decoding="async"`, and lazy loading at build time to prevent layout shifts, and strips a leading `_` from `![_alt]` when skipping `<figcaption>`.

## Troubleshooting

- `.astro/data-store.json` caches rendered markdown across builds. If rendered content looks stale
  after config changes, remove `.astro/` and rebuild.
- `dist/` is generated output; never edit it by hand.
