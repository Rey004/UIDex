<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

---

# UIDEX V2 — Agent & Engineering Guide

## 1. Project Overview
- **What UIDEX is:** An independent, curated frontend UI discovery platform and AI-ready toolkit built for designers and developers.
- **V2 Vision (Three Connected Layers):**
  1. **UI Libraries (`/explore`, `/libraries/[slug]`):** Curated directory of UI component kits, design systems, motion engines, icon sets, CSS tools, data-viz, forms/tables, and 3D/WebGL libraries with side-by-side comparison.
  2. **Design Skills (`/skills`, `/skills/[slug]`):** Reusable, Agent Skills-compatible (`SKILL.md`) UI/UX instruction packs developers can search, preview, copy, and download for AI coding tools.
  3. **UIDEX MCP (`/api/mcp`, `/mcp`):** Public, stateless Streamable HTTP Model Context Protocol server exposing published libraries, comparison, usage guidance, and Design Skills directly inside Cursor, Claude Desktop, Claude Code, VS Code, and compatible clients.
- **Cost & Scope Constraints:**
  - Zero-cost (₹0) infrastructure objective initially.
  - **Excluded from roadmap:** Paid AI inference APIs, paid vector DBs/semantic search SaaS, user login/OAuth walls (bookmarks & recent views remain local-first in browser storage), or paid serverless upgrades.

## 2. Technology Stack (Verified)
- **Framework:** Next.js `16.5.0` (App Router, Turbopack, `cacheComponents: true`, `partialPrefetching: true`)
- **UI Library:** React `19.3.1`
- **Language:** TypeScript `^5`
- **Styling:** Tailwind CSS `^4.3.3` (`@tailwindcss/turbopack`, `@import "tailwindcss"` in `src/app/globals.css`)
- **Icons & Utilities:** `lucide-react` `^1.88.0`, `cheerio` `^1.2.0` (metadata extraction), `zod` `^4.6.7`
- **Database:** Native `mongodb` driver `^7.10.0` (no Mongoose ODM)
- **MCP SDK (V2):** `@modelcontextprotocol/sdk` (`WebStandardStreamableHTTPServerTransport`)
- **Hosting:** Vercel Hobby (Free tier) + MongoDB Atlas M0 (Free tier) + optional Cloudflare Workers Free edge proxy (`workers/mcp/`)

## 3. Project Architecture
- `src/app/` — App Router pages and route handlers:
  - `/` (`page.tsx`) — Hero (`DigitalPlanet`, `HeroSearchBar`, `HeroSideHalftone`), category marquee, `MobileLibrarySwiper` discovery rows (`Underrated`, `Popular`, `Recent`, `RecentlyViewedStrip`).
  - `/explore` — Full filterable UI library directory + side-by-side comparison tray.
  - `/libraries/[slug]` — Editorial library profile with stack metadata, highlights, and usage guidance.
  - `/skills`, `/skills/[slug]` — Design Skills directory, `SKILL.md` preview, copy, and `.md`/bundle download.
  - `/mcp` — MCP setup instructions (Cursor, Claude Desktop, Claude Code, VS Code, generic HTTP clients).
  - `/bookmarks`, `/about`, `/submit`, `/owners`, `/curator`, `/contact`, `/privacy`, `/terms`.
  - `/api/libraries/**`, `/api/skills/**`, `/api/submissions`, `/api/ingest/**`, `/api/image-proxy`, `/api/mcp`.
- `content/skills/` — GitHub-stored Agent Skills packages (`<slug>/SKILL.md` + `references/*.md`), bundled via `outputFileTracingIncludes` in `next.config.ts`.
- `src/lib/db/` — `mongodb.ts` (connection + index initialization + local/prod routing), `libraries.ts`, `sync.ts` (production-to-local sync for libraries).
- `src/lib/services/` — Shared domain services (`library.service.ts`, `skill.service.ts` reading `content/skills/`, `comparison.service.ts`) consumed by **both** Next.js pages/API routes and the MCP server so query/filtering logic is never duplicated.
- `src/lib/mcp/` — Stateless `McpServer` factory, Zod tool definitions (6 tools), read-only resources (3 resources), and `recommend-ui-stack` prompt.
- `src/components/` — Reusable UI building blocks (`layout/`, `library/`, `skills/`, `home/`, `explore/`, `mcp/`, `providers/`).
- `scripts/` — `sync-database.ts`, `check-database-sync.ts`, `dev-with-sync.ts`, `ingest.ts`, `batch-add.ts`, `mcp-local.ts`, `verify-v2.ts`.

## 4. Database Rules
- **Collections (`uidex` database, fallback `atlasui`):**
  - `libraries`: `slug` (unique), `normalizedUrl` (unique), `name`, `tagline`, `description`, `websiteUrl`, `docsUrl`/`documentationUrl`, `githubUrl`, `categories[]`, `frameworks[]`, `styling[]`, `pricing` (`free | freemium | paid`), `tags[]`, `features[]`, `verified`, `featured`, `status` (`published | draft | archived`), `placementTier` (`standard | featured | sponsored`), `installCommand`, telemetry (`views`, `bookmarksCount`, `popularityScore`), timestamps.
  - `submissions`: community library additions & owner update/removal requests.
  - `sync_meta`: local sync state (`lastSyncedAt`, summary counts).
- **Design Skills Storage (`content/skills/<slug>/` in GitHub):**
  - Skills are stored as reviewed Markdown files in GitHub (`content/skills/<slug>/SKILL.md` + `references/*.md`) rather than MongoDB, parsed via `src/lib/services/skill.service.ts`. Only `status: published` skills are exposed publicly.
- **Browser Local Storage (`UserLibraryProvider.tsx`):**
  - Library bookmarks (`atlasui:bookmarks:v1`), skill bookmarks (`uidex:skill-bookmarks:v1`), custom bookmark folders (`uidex:bookmark-folders:v1`), and recently viewed items (`atlasui:recent:v1`) stay local-first in browser storage.
- **Local vs Production Safety Rules:**
  - When `NODE_ENV === "development"` and `MONGODB_URI_LOCAL` is set, local server writes MUST target `MONGODB_URI_LOCAL` only—never production.
  - `MONGODB_URI_PRODUCTION` must be a **read-only** MongoDB Atlas user credential used exclusively by local sync scripts (`npm run db:sync`, `npm run db:sync:check`).
  - Sync must validate `MONGODB_URI_LOCAL !== MONGODB_URI_PRODUCTION`, upsert by `slug` preserving existing IDs where practical, handle unpublished production records safely (mark `draft` locally rather than blind wipe), and never overwrite or reset production records.

## 5. MCP Development Rules
- **Public Endpoint:** `/api/mcp` (configured publicly via `NEXT_PUBLIC_MCP_URL` or runtime site URL; e.g. `https://<domain>/api/mcp`).
- **SDK & Transport:** `@modelcontextprotocol/sdk` using `WebStandardStreamableHTTPServerTransport` in **stateless mode** (`sessionIdGenerator: undefined`) so it runs without sticky sessions or external session stores.
- **Runtime Note:** Standard `mongodb` (`mongodb+srv://`) Node driver relies on TCP pooling + `dns.resolveSrv`, which has runtime limitations on raw Cloudflare Workers isolates; therefore, the primary zero-cost DB-backed MCP endpoint runs on the Next.js Node.js App Router route `/api/mcp` (Vercel Hobby free tier), with an optional Cloudflare Workers edge proxy in `workers/mcp/`.
- **Six Required Tools:** `search_libraries`, `get_library_details`, `compare_libraries`, `search_design_skills`, `get_design_skill`, `get_library_usage`.
- **Resources & Prompt:** `uidex://catalog`, `uidex://categories`, `uidex://design-skills`, and prompt `recommend-ui-stack`.
- **Rules:** Reuse `src/lib/services/*` exclusively, expose **only** `status: "published"` records, label `sponsored` placements clearly if returned, never fabricate install commands/API usage (cite official docs when unverified), enforce sliding-window rate limits, and never require paid AI APIs.

## 6. Design Skills Conventions
- **Agent Skills Format:** Every skill resolves cleanly to an Agent Skills-compatible `SKILL.md` package:
  ```text
  <skill-slug>/
  ├── SKILL.md
  └── references/
  ```
- `SKILL.md` includes YAML frontmatter (`name`, `description`, `version`, `author`, `license`, `category`, `tags`, `compatibility`) followed by clear, actionable design rules, guidelines, anti-patterns, and checklists.
- Only `status: "published"` skills are accessible in `/skills`, downloads, and MCP (`search_design_skills`, `get_design_skill`).

## 7. UI & Design System
- **Visual Identity:** Light editorial `#FAFBFD` canvas + subtle 24px grid/pixel dot background (`.bg-atlas-grid`), crisp white cards (`#FFFFFF`, `border-slate-200/90`, `rounded-2xl`), deep ink `#0B1220`, and cobalt blue `#2563EB` (`blue-600`) primary accents with pixel corner ticks (`rounded-[2px]`).
- **Typography:** `Plus Jakarta Sans` (`--font-jakarta`), `Pixelify Sans` (`--font-pixel` / `.font-pixel` for display headings & brand mark), `JetBrains Mono` (`--font-mono` for labels, counts, and code).
- **Mandatory Navbar & Hero Layout Requirement (Desktop + Mobile):**
  - `Navbar` uses `fixed inset-x-0 top-0 z-40` above hero elements—it does **not** occupy normal flow or push the hero down.
  - Hero `<section>` starts at page `Y = 0` directly behind the navbar on both desktop and mobile (`bg-atlas-grid`, ambient glows, and `HeroSideHalftone` extend to the top edge behind the navbar).
  - Inner hero text/controls use safe inner vertical spacing so no heading or button is covered by the navbar, while `Navbar` stays transparent at `Y = 0` and fades in its subtle scroll blur (`backdrop-blur-md`) on scroll.
  - On non-hero pages (`pathname !== "/"`), the `70px` top spacer prevents content from starting under the fixed navbar.

## 8. Coding Standards
- Strict TypeScript (`npx tsc --noEmit`) and Zod schema validation at API & MCP boundaries.
- Keep Server Components as default (`page.tsx`), push interactivity into `"use client"` components.
- With Next.js `cacheComponents: true`: wrap async DB reads in `"use cache"` with `cacheTag(...)` + `cacheLife(...)` OR `<Suspense>` with `await connection()`, and guard build-time calls cleanly when DB is unreachable.
- Never duplicate query or business logic between UI routes and MCP tools.

## 9. Safe Development Rules
- Inspect existing files before modifying them; make targeted changes rather than wholesale rewrites.
- Never commit `.env`, `.env.local`, credentials, or local DB dumps.
- Never run destructive database operations against production.
- Verify changes with `npx tsc --noEmit`, `npm run lint`, and `npm run build` (plus targeted test scripts).

## 10. Commands & Environment Variables
- **Commands:**
  - `npm run dev` — Syncs local DB cleanly (if `MONGODB_URI_PRODUCTION` & `MONGODB_URI_LOCAL` are configured and stale, offline-safe) then starts `next dev`.
  - `npm run dev:raw` — Starts `next dev` directly without pre-sync.
  - `npm run build` — Production Next.js build.
  - `npm run lint` — ESLint check.
  - `npm run db:sync` — Manually sync published production library data into local DB.
  - `npm run db:sync:check` — Read-only comparison check between production & local DB counts/freshness.
  - `npm run mcp:dev` — Run UIDEX MCP server over stdio locally.
  - `npm run verify:v2` — Runs automated V2 service, sync-guard, and MCP client integration tests.
- **Environment Variables (names only — never commit values):**
  - `MONGODB_URI` — Primary connection string (production / fallback).
  - `MONGODB_URI_LOCAL` — Local development MongoDB URI (local dev writes go here).
  - `MONGODB_URI_PRODUCTION` — Read-only Atlas production URI for local sync scripts.
  - `MONGODB_DB`, `MONGODB_DB_LOCAL`, `MONGODB_DB_PRODUCTION` — Database names (defaults: `uidex` / `atlasui`).
  - `ADMIN_INGEST_KEY` — Secret key for `/curator` and `/api/ingest/**`.
  - `NEXT_PUBLIC_SITE_URL` — Public base URL.
  - `NEXT_PUBLIC_MCP_URL` — Public Streamable HTTP MCP endpoint URL displayed on `/mcp`.
  - `NOTIFY_EMAIL`, `RESEND_API_KEY` — Submission email notification settings.

## 11. Token-Efficient Agent Workflow
1. Read this `AGENTS.md` first before starting any task.
2. Inspect only files directly related to the requested change; use `Select-String`/`rg` line ranges before reading large files.
3. Reuse `src/lib/services/*`, `src/lib/types/*`, `src/lib/validation/*`, and `src/components/library/*`.
4. Keep edits minimal and local; avoid regenerating already-verified documentation.
5. Run targeted verification scripts + `npx tsc --noEmit` + `npm run lint` after changes.
6. Update `AGENTS.md` whenever architecture, commands, schemas, or MCP tools evolve.
