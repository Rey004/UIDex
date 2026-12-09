<div align="center">
  <img src="./public/brand/uidex-logo.webp" alt="uidex logo" width="88" height="88" />
  <h1>uidex</h1>
  <p>
    <strong>UI libraries &amp; skills, built for humans &amp; AI.</strong><br />
    An AI-ready UI discovery toolkit combining UI component libraries, UI &amp; portfolio inspirations, reusable Agent Design Skills (<code>SKILL.md</code>), and a public MCP server for modern coding workflows.
  </p>
</div>

---

## Table of Contents

- [About uidex](#about-uidex)
- [What uidex Provides](#what-uidex-provides)
- [Guide: Using UI Libraries & Inspirations](#guide-using-ui-libraries--inspirations)
- [Guide: Using Design Skills (SKILL.md)](#guide-using-design-skills-skillmd)
- [Guide: Connecting UIDEX MCP](#guide-connecting-uidex-mcp)
- [Categories](#categories)
- [Design Skills Index (11)](#design-skills-index-11)
- [How to Contribute](#how-to-contribute)
- [For Library Owners](#for-library-owners)

---

## About uidex

**uidex** brings together three connected layers in one calm, searchable toolkit:

1. **UI Libraries & Inspirations:** Discover component kits, motion engines, icon packs, and UI/portfolio inspiration sites (`90+` indexed resources).
2. **Design Skills (`SKILL.md`):** Grab reusable UI/UX instruction packs built for AI coding assistants.
3. **UIDEX MCP:** Connect your AI editor directly to uidex so your coding agent can search libraries, compare stacks, and pull Design Skills right inside your codebase.

---

## What uidex Provides

- **◈ Interactive Discovery Homepage:** Instant search pill, interactive digital halftone globe, discipline marquee, mixed **Underrated Resources** & **Popular Resources** carousels, and **Recently Viewed** history.
- **⊞ Explore Directory (`/explore`):** Loads 30 libraries at a time with **Load More**, collapsible filter controls, side-by-side comparison, and step-by-step installation guides on every profile.
- **✧ UI & Portfolio Inspiration:** Dedicated category for curated web, motion, landing page, and portfolio inspiration galleries.
- **✦ Design Skills (`/skills`):** Reusable `SKILL.md` packs with live previews, one-click copy, `.md`/`.zip` downloads, and beginner-friendly install steps.
- **⇝ UIDEX MCP (`/mcp`):** Free public Streamable HTTP MCP endpoint for Cursor, Claude Code, Claude Desktop, VS Code, Windsurf, and Antigravity.
- **◈ Local-First Bookmarks (`/bookmarks`):** Save both UI libraries and Design Skills into custom folders stored locally in your browser—no account required.

---

## Guide: Using UI Libraries & Inspirations

1. **Browse & Filter (`/explore`):**
   - Use the search bar or sidebar filters (**Category**, **Framework**, **Styling**, **Pricing**) to narrow down results.
   - Directories load 30 items at a time—click **Load More** at the bottom to fetch the next 30.
2. **Compare Side-by-Side:**
   - Click **Compare** in the directory header to compare multiple libraries across frameworks, styling, pricing, and documentation.
3. **Follow the Quick Installation Guide:**
   - Open any library profile (`/libraries/[slug]`) to view its **Quick Installation Guide** in 3 beginner-friendly steps with a copyable install command or direct official docs link.
   - For **UI & Portfolio Inspiration** listings, follow the **How to Use This Inspiration Gallery** guide—no package installation needed.
4. **Bookmark Into Folders:**
   - Click the bookmark icon on any card to save it locally and organize resources into custom folders on `/bookmarks`.

---

## Guide: Using Design Skills (`SKILL.md`)

Design Skills are portable Markdown rule packs that help AI coding assistants follow consistent UI/UX craft.

1. **Find a Skill (`/skills`):**
   - Filter by category (such as Dashboard Design, Typography, or Accessibility), AI tool compatibility, or tags.
2. **Download or Copy (`/skills/[slug]`):**
   - Click **Download .md**, **Download Bundle** (`.zip` with `references/`), or **Copy SKILL.md**.
3. **Add to Your Project:**
   - Save the file inside your project at `.agents/skills/<skill-slug>/SKILL.md` (or paste it into your editor's rules/instructions).
4. **Use in Chat:**
   - Ask your AI assistant: *"Follow the Dashboard Design skill while building this UI."*

---

## Guide: Connecting UIDEX MCP

Connect your AI editor to uidex in 3 steps—no API key or repository cloning needed:

1. **Copy the Public Endpoint:** Open `/mcp` on uidex and copy the Streamable HTTP endpoint (`https://uidex.site/api/mcp`).
2. **Add to Your Editor:**
   - **Cursor:** Add `url` under `mcpServers.uidex` in `.cursor/mcp.json`.
   - **Claude Code:** Run `claude mcp add --transport http uidex https://uidex.site/api/mcp`.
   - **Claude Desktop:** Add `mcp-remote` with the endpoint URL inside `claude_desktop_config.json`.
   - **VS Code:** Add `type: "http"` and `url` under `servers.uidex` in `.vscode/mcp.json`.
3. **Use Tools, Resources & Prompts in Chat:**
   - **Tools:** `search_libraries`, `get_library_details`, `compare_libraries`, `search_design_skills`, `get_design_skill`, `get_library_usage`.
   - **Resources:** `uidex://catalog`, `uidex://categories`, `uidex://design-skills`.
   - **Prompt:** `recommend-ui-stack`.
   - *Example:* *"Use uidex to find free React + Tailwind animation libraries and load the accessibility Design Skill."*

---

## Categories

| Symbol | Category | Focus |
| :---: | :--- | :--- |
| `⊞` | **Component Libraries** | Accessible primitives, interactive widgets, and full UI kits |
| `◈` | **Design Systems** | Multi-brand tokens, guidelines, and enterprise component systems |
| `⇝` | **Animation & Motion** | Physics springs, scroll choreography, and micro-interactions |
| `✦` | **Icon Sets** | Vector SVG icon families, brand logos, and glyph systems |
| `#` | **CSS & Styling** | Utility frameworks, zero-runtime styling, and CSS engines |
| `◫` | **Charts & Data Viz** | Composable charts, dashboards, and interactive data plots |
| `▤` | **Forms & Tables** | Headless data tables, schema validation, and form inputs |
| `◇` | **3D & WebGL** | WebGL scenes, shaders, spatial UI, and creative canvases |
| `✧` | **UI & Portfolio Inspiration** | Curated web galleries, landing page patterns, motion reels, and portfolios |

---

## Design Skills Index (11)

| Skill | Category | Focus |
| :--- | :--- | :--- |
| **Accessibility** | Accessibility | WCAG contrast, keyboard navigation, ARIA landmarks, and focus rules |
| **Dashboard Design** | Dashboard Design | Scannable KPI hierarchies, sidebars, and dense analytics tables |
| **Design Systems** | Design Systems | Semantic tokens, component APIs, elevation, and theme parity |
| **Forms & Input Design** | Forms & Input Design | Clean validation, inline hints, and accessible form ergonomics |
| **Impeccable Design Craft** | Design Systems | Visual polish, spacing restraint, and anti-slop UI discipline |
| **Landing Page Design** | Landing Page Design | Hero pacing, editorial narrative sections, and clear CTAs |
| **Micro-interactions** | Micro-interactions | Purposeful transitions, hover/focus feedback, and reduced motion |
| **Responsive Design** | Responsive Design | Fluid breakpoints, mobile-first navigation, and touch targets |
| **Taste Skill** | Landing Page Design | Editorial composition, spatial rhythm, and template restraint |
| **Typography** | Typography | Modular type scales, line measure, and tabular numerals |
| **Vercel Web Design Guidelines** | Accessibility | Production web ergonomics, layout stability, and fast feedback |

---

## How to Contribute

We welcome contributions from designers, frontend developers, and library creators:

1. **Suggest a New UI Library or Inspiration Site**
   - Visit the **Submit a Library** page (`/submit`) inside **uidex** and share the name, official URL, categories, and a short summary.
2. **Contribute a Design Skill**
   - Add a new folder under `content/skills/<skill-slug>/SKILL.md` following the Agent Skills format and open a pull request.
3. **Report Broken Links or Improve Metadata**
   - Open an issue on GitHub with the resource name and the details that need correction.
4. **Support uidex**
   - If uidex helps your workflow, you can support ongoing curation on [Buy Me a Coffee](https://buymeacoffee.com/revanshu).

---

## For Library Owners

**uidex** is an independent discovery toolkit and does not imply official affiliation with any listed project. If you are the creator or maintainer of a listed resource and would like to update your description, refresh your links, or request listing removal, use the **For Library Owners** page (`/owners`) or the owner link at the bottom of your resource's profile page.
