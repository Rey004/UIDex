---
name: micro-interactions
title: "Purposeful Micro-interactions"
description: "Implement fast, hardware-accelerated transitions, tactile button feedback, and accessible reduced-motion defaults that clarify state changes."
whenToUse: "Use when adding hover feedback, collapsible drawers, sliding active pills, card transitions, or loading indicators."
category: micro-interactions
version: "1.0.0"
author: "uidex Curators"
license: MIT
status: published
compatibility: ["Cursor", "Claude Code", "Claude Desktop", "VS Code", "Windsurf", "Antigravity"]
tags: ["motion", "animations", "transitions", "reduced-motion", "ux"]
source: https://github.com/Rey004/UIDex/tree/main/content/skills/micro-interactions
---

## Core Principles

1. **Animate Only Composited Properties:**
   - Stick to `transform` and `opacity` for 60fps UI transitions. Avoid animating `width`, `height`, or `top/left` on heavy lists where transforms suffice.
2. **Fast, Snappy Timing Curves:**
   - Micro-feedback (hover, press, pill switch): `150ms–220ms` ease-out.
   - Drawers, menus, and popups: `260ms–320ms` using `cubic-bezier(0.22, 1, 0.36, 1)` on enter and crisp `200ms` ease-in on exit.
3. **Symmetric Enter and Exit Transitions:**
   - Never abruptly unmount overlays on close; transition visibility/opacity/scale smoothly before hiding interaction (`pointer-events-none invisible`).
4. **Always Honor `prefers-reduced-motion`:**
   - Disable decorative marquee/float loops and shorten JS-driven loaders when `(prefers-reduced-motion: reduce)` matches.
