---
name: dashboard-design
title: "Dashboard Design"
description: "Design scannable, data-dense analytics and operations dashboards with clear visual hierarchy, predictable card rhythms, and restraint in color usage."
whenToUse: "Use when building admin panels, SaaS analytics views, telemetry monitors, financial workspaces, or operational tables."
category: dashboard-design
version: "1.0.0"
author: "uidex Curators"
license: MIT
status: published
compatibility: ["Cursor", "Claude Code", "Claude Desktop", "VS Code", "Windsurf", "Antigravity"]
tags: ["dashboard", "analytics", "kpi", "tables", "sidebar"]
source: https://github.com/Rey004/UIDex/tree/main/content/skills/dashboard-design
---

## Core Principles

1. **Establish a strict 3-tier hierarchy:**
   - **Tier 1 (Top KPI Strip):** 3 to 4 primary metrics max. Use `tabular-nums`, concise labels, and a muted comparison delta.
   - **Tier 2 (Primary Signal):** One dominant chart or operational view occupying 60–70% visual weight.
   - **Tier 3 (Supporting Details):** Activity logs, secondary tables, or breakdown lists below the fold.
2. **Reserve saturated accent colors for actionable or semantic states:**
   - Neutral surfaces (`#FAFBFD` canvas, `#FFFFFF` cards, subtle `1px` slate borders) should make up 90%+ of the viewport.
   - Use primary blue for active navigation, primary CTAs, and selected series. Reserve red/amber/green strictly for status badges.
3. **Tabular Precision:**
   - Apply `font-variant-numeric: tabular-nums` on every KPI, table cell number, currency, percentage, and timestamp.
   - Right-align numeric columns in tables and left-align text identifiers.
4. **Resilient Empty, Loading, and Error States:**
   - Match skeleton dimensions to real cards so layout shifts (`CLS`) stay near zero.
   - Empty states must explain *why* data is missing and offer one clear next action.

## Anti-Patterns to Avoid
- Do not stack heavy drop shadows inside nested cards; use crisp `1px` borders instead.
- Do not cram >5 columns into narrow viewports without horizontal scroll or priority column hiding.
- Do not mix multiple chart color palettes on the same view.
