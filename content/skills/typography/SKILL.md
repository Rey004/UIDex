---
name: typography
title: "Editorial & UI Typography"
description: "Enforce readable type scales, optimal line measures, font-role discipline, and crisp numeric formatting across web interfaces."
whenToUse: "Use whenever establishing typographic hierarchy, styling documentation/editorial pages, or tuning font sizes across mobile and desktop."
category: typography
version: "1.0.0"
author: "uidex Curators"
license: MIT
status: published
compatibility: ["Cursor", "Claude Code", "Claude Desktop", "VS Code", "Windsurf", "Antigravity"]
tags: ["typography", "fonts", "readability", "scale", "hierarchy"]
source: https://github.com/Rey004/UIDex/tree/main/content/skills/typography
---

## Core Principles

1. **Limit Font Families to 2–3 Intentional Roles:**
   - **Display:** Expressive heading voice for hero titles and major section headers.
   - **Body Sans:** Clean geometric or neo-grotesque UI sans for prose, buttons, and cards.
   - **Monospace:** Technical metadata, counts, keyboard shortcuts, badges, and code snippets.
2. **Control Line Measure & Leading:**
   - Constrain reading prose to `55ch–70ch` (`max-w-lg` to `max-w-2xl`).
   - Display headings: tight line height (`1.05–1.15`) and subtle negative tracking (`-0.02em`).
   - Body copy: `1.5–1.65` line height for effortless scanning.
3. **Use Tabular Numerals for Dynamic Data:**
   - Counters, metrics, pagination `01/03`, loaders `0%–100%`, and table numbers must set `font-variant-numeric: tabular-nums` to avoid jitter.
4. **Mobile Type Scaling:**
   - Keep body text `>= 14px` (inputs `>= 16px` on mobile if avoiding iOS auto-zoom, or `14px` crisp pills). Scale headings gracefully rather than shrinking below clear hierarchy.
