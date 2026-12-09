---
name: design-systems
title: "Tokenized Design Systems"
description: "Organize semantic color tokens, consistent surface elevations, border radii, and reusable component primitives that scale without visual drift."
whenToUse: "Use when creating shared component libraries, unifying visual themes across pages, or refactoring duplicated styles into reusable primitives."
category: design-systems
version: "1.0.0"
author: "uidex Curators"
license: MIT
status: published
compatibility: ["Cursor", "Claude Code", "Claude Desktop", "VS Code", "Windsurf", "Antigravity"]
tags: ["design-systems", "tokens", "components", "theming", "css"]
source: https://github.com/Rey004/UIDex/tree/main/content/skills/design-systems
---

## Core Principles

1. **Semantic Tokens Over Raw Palette Guesswork:**
   - Map surface roles explicitly: `--background` (canvas), `--surface` (cards), `--foreground` (primary ink), `--muted` (secondary text), `--border`, `--accent` (primary action).
2. **Consistent Radius & Border Language:**
   - Nested elements scale radius down harmoniously: outer panels `rounded-2xl` (`16px`), inputs/buttons `rounded-xl` (`12px`), pills/badges `rounded-md` (`6px`) or `rounded-full`.
   - Prefer crisp `1px` borders with faint tinted shadows (`rgba(37, 99, 235, 0.18)`) over muddy grey drop shadows.
3. **Single Source of Truth Primitives:**
   - Reuse existing Badge, Card, Loader, and Button variants via explicit variant props (e.g., `compactMobile`, `size`) rather than cloning components.
