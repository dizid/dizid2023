# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start development server (Vite)
npm run build    # Build for production
npm run preview  # Preview production build locally
npm test         # Unit tests (node --test, scripts/*.test.mjs)
npm run visits:report -- --days=7   # Read-only visitor counts from the live site (add --line for one line)
```

## Architecture

This is a Vue 3 portfolio website for Marc de Ruijter, built with Vite, prerendered via `vite-ssg`, and deployed on Netlify.

### Tech Stack
- **Vue 3** with Composition API (`<script setup>` syntax)
- **Vite 7** for build tooling
- **vite-ssg** for static prerendering — `npm run build` runs `vite-ssg build`, which renders each route to real static HTML (`dist/index.html`, `dist/projects.html`, `dist/hire.html`, `dist/hire/mvp-development.html`, `dist/what-is-dizid.html`) so crawlers that don't execute JS still see real content. Client-side hydration/SPA nav still works after load.
- **@unhead/vue** (via vite-ssg) for per-route `<title>`/meta/canonical/OG tags and JSON-LD, set via `useHead()` in `src/App.vue` (sitewide Organization schema) and each `src/views/*.vue` (per-route tags + BreadcrumbList via `src/composables/useBreadcrumbSchema.js`)
- **CSS Variables** for theming (dark theme)
- **Font Awesome** for icons — self-hosted via `@fortawesome/fontawesome-free`, imported in `src/main.js` (not CDN). Only `fa-solid` and `fa-brands` styles are used.

### Component Structure
`src/App.vue` is the root — `NavBar` + `<router-view>` + `FooterSection` on every route. `src/router/index.js` defines routes: `/` (`HomeView.vue`), `/projects`, `/hire`, `/hire/mvp-development`, `/what-is-dizid`. `WhoShouldUseSection` and `FaqSection` (schema-backed, prop-driven) are reused across views.

`HomeView.vue` composes (in order): `HeroSection` → `ProblemSection` → `OffersSection` → `WhyMeSection` → `ProcessSection` → `ProofSection` → `WhoShouldUseSection` → `FaqSection` → `ContactSection`. As of 2026-09-22 this replaced the older `AboutSection`/`ProjectsSection`/`SkillsSection`-on-homepage structure — the site is positioned for non-technical founders/business owners (problem → offers → why-me → process → proof), not as a developer portfolio. `SkillsSection` still exists but is no longer mounted on the homepage. `OffersSection` and `ProofSection` read from `src/data/services.js` and `src/data/caseStudies.js`, which are also reused by `HireView.vue` and `MvpDevelopmentView.vue` — edit those data files, not the per-page copies, when prices/timelines/case studies change. Small fixed-price jobs (€490 AI chat assistant, €390 AI notice for a chatbot) are `quickOffers` in `src/data/services.js`, rendered by `src/components/QuickOffers.vue` under the project offers on `/` and `/hire`; the `/hire` form's service and budget selects have matching options.

### Measured AI-findability pages (don't edit casually)
- `/fixed-price-mvp-for-non-technical-founders` (`FixedPriceMvpView.vue`): Foreground order 036 test page (M4 niche 101), measured until the day-14 round on 2026-11-17.
- `/freelance-developer-ai-functies-toevoegen-webapp` (Dutch) and `/add-ai-features-to-your-existing-app` (English), both `AiFeaturesView.vue` with content in `src/data/aiFeaturesPages.js` (T-0052). The Dutch text is Foreground's fix-kit output for M4 niche 102, which was 036's untouched control, so these pages went live only after the 036 day-14 round. Both routes share one component: everything in it is computed from the `lang` prop (Vue Router reuses the instance on the language link). `App.vue` sets `<html lang="en">` as the sitewide default; the Dutch page overrides it.
- Edits to these pages change what is being measured: keep them to facts that change, and note the date.

### Blog (since 2026-11-09)
`/blog` (`BlogIndexView.vue`) lists posts; each post is a prerendered static route `/blog/<slug>` (`BlogPostView.vue`, one route per post, built from the list in `src/data/blogPosts.js`). Post bodies (one lazy chunk each, loaded by the route in `src/router/index.js`) are plain HTML fragments in `src/content/blog/<slug>.html` (only h2/h3/p/ul/ol/li/a/strong/em/code; rendered with v-html, our own content only). To add a post: add an entry (title ≤65 chars, meta description 140-155 chars, dates) to `blogPosts.js` and the HTML file. `scripts/build-blog-feeds.mjs` runs after `vite-ssg build`: it appends `/blog` + every post to `dist/sitemap.xml` (public/sitemap.xml stays for static pages) and writes `dist/rss.xml`. Each post gets canonical, OG article tags and BlogPosting + BreadcrumbList JSON-LD. Footer has the Blog link; the top nav does not.

### Visitor counting (since 2026-11-09, board task T-0063)
Cookie-less, no consent banner needed: `src/services/visits.js` (hooked in `src/main.js`, browser only) sends one beacon per page view to `POST /api/hit` (`netlify/functions/hit/hit.mts`, validation in `visit.mts`), which stores one anonymous JSON record per hit in the Netlify Blobs store `visits`, key `YYYY-MM-DD/<ms>-<rand>`: time, page path, landing yes/no, referring site + utm_source (landings only), phone/desktop. No IP, cookie, ID or user agent is stored. Skipped: bots/crawlers/headless browsers (server), local dev, `navigator.webdriver`, and devices opted out with `?nocount=1` (`?nocount=0` undoes it; Marc's own phone should use it). Only production writes to the site-wide store; previews and draft deploys write to a deploy-scoped store. Rate limit 30 hits/min per IP. Read with `npm run visits:report` (uses the Netlify CLI login; read-only). "Visits" = landings (first page of a visit). Free plan: each hit is one function run (125k/month included).

### Styling System
- `src/assets/styles/variables.css` - CSS custom properties (colors, spacing, typography, shadows)
- `src/assets/styles/main.css` - Global styles and utility classes
- Components use scoped styles with CSS variables from the design system
- Utility classes available: `.container`, `.section`, `.btn`, `.card`, `.tag`, `.grid-2`, `.grid-3`, `.text-gradient`, margin/gap utilities

### Conventions
- Components use Vue 3 `<script setup>` with `defineProps()` for type-safe props
- Colors: `--color-accent` (indigo #6366f1), `--color-secondary` (emerald #10b981)
- Transitions use `--transition-fast/base/slow` variables
- Responsive breakpoints: 768px (mobile), 1024px (tablet)

## Preferences

- Act like a senior developer
- Write complete, working code - no mocks, stubs, or TODOs
- Use clear comments in code
- Keep existing working code intact when adding features
- Modular, maintainable structure

## Code Style

- Prefer simple solutions over clever ones
- Use descriptive variable names
- Keep functions small and focused

## Communication

- Be concise and direct
- Explain trade-offs when relevant
- Ask clarifying questions before making large changes

## Deployment

- **Netlify project:** pensive-franklin-206069 (ID: `67de6a8a-2b1e-4daa-a744-675b7538ed7d`)
- **Production domain:** https://dizid.com
- **GitHub repo:** github.com/dizid/dizid2023 — default branch and Netlify's production branch are both `main` (fixed 2026-09-22, see below)
- Netlify builds via `npm run build` → publishes `dist/`, auto-deploys on push to `main`
- Contact form + `/hire` form use Netlify Forms — see the hidden static `<form>` blocks in `index.html` (required because Netlify's form-detection crawler doesn't see Vue-rendered forms). Any new form needs a matching hidden form block.
- Form email alerts (Netlify → Site → Forms → notifications): both `contact` and `hire` email marc@dizid.com, arriving in Marc's Gmail. The `hire` alert was missing until 2026-11-09 (its 2 earlier submissions never emailed). Most submissions are spam; Netlify's spam filter catches the bulk.
- `/pricing`, `/work`, `/contact` are 301 redirects in `netlify.toml` (to `/hire#services`, `/hire#case-studies`, `/#contact`); keep them above the `/*` rule.
- Unknown URLs (since 2026-11-10, T-0248): the `/*` rule serves `dist/404.html` with status 404 (the router's catch-all `NotFoundView`, prerendered via `ssgOptions.includedRoutes` + `/404`, noindex). There is no SPA fallback any more: every page must be a prerendered route (all current routes are static), or it will 404.

### Known-fixed issue: branch mismatch silently stopped deploys (2026-09-22)
For an unknown period up to 2026-09-22, GitHub's default branch was `master` and Netlify's Production branch setting (Site configuration → Developer settings → Branches and deploy contexts) was also `master`, but all commits were being pushed to `main`. Netlify never saw those pushes, so dizid.com kept serving an Aug-24 build while `main` moved on — with no error anywhere, since nothing failed, it just never ran. Fixed by fast-forwarding `master` to `main`, then changing both GitHub's default branch and Netlify's Production branch to `main`; `master` is no longer used and can eventually be deleted.
**Netlify's Production branch field cannot be changed via the Sites API** (`PATCH /sites/{site_id}` silently ignores writes to `build_settings.repo_branch`, confirmed 2026-09-22 across multiple payload shapes) — it must be changed by hand in the dashboard. If a deploy ever again looks stuck (GitHub has new commits on `main` but dizid.com doesn't change), check this setting first before assuming a build failure.
