---
name: responsive-design
title: "Responsive Layout Systems"
description: "Build adaptive mobile-first layouts with comfortable touch targets, multi-column breakpoints, and horizontal swipe patterns that avoid cramped stacking."
whenToUse: "Use when adapting desktop grids, sidebars, navigation menus, and media cards to phones and tablets without horizontal overflow."
category: responsive-design
version: "1.0.0"
author: "uidex Curators"
license: MIT
status: published
compatibility: ["Cursor", "Claude Code", "Claude Desktop", "VS Code", "Windsurf", "Antigravity"]
tags: ["responsive", "mobile", "breakpoints", "swiper", "touch"]
source: https://github.com/Rey004/UIDex/tree/main/content/skills/responsive-design
---

## Core Principles

1. **Prevent Uncontrolled Overflow:**
   - Guard `body` with `overflow-x: hidden` and pair flex/grid children with `min-w-0` so long titles truncate cleanly instead of breaking columns.
2. **Mobile Touch Targets & Density:**
   - Keep interactive buttons/links `>= 36px–44px` height with `>= 8px` spacing.
   - On narrow phones (`< 640px`), prefer compact 2-up cards or horizontal snap swipers (`snap-x snap-mandatory`) with clear pagination rather than endlessly stacking tall single-column cards.
3. **Adaptive Navigation & Filter Controls:**
   - Replace wide desktop filter sidebars with a bottom-right floating action button + anchored compact popup drawer on mobile (`< 1024px`).
   - Full-viewport mobile navigation overlays must lock background scroll, animate smoothly, and respond to `Escape`.
4. **Hero Viewport Discipline:**
   - Use `svh` / `dvh` (`min-h-[95svh]`) for mobile hero framing so mobile browser URL bars never clip key controls.
