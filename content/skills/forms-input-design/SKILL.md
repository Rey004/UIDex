---
name: forms-input-design
title: "Forms & Input Architecture"
description: "Structure clean, low-friction forms with explicit labels, client/server Zod parity, clear validation errors, and keyboard-friendly search inputs."
whenToUse: "Use when creating search bars, submission flows, multi-filter sidebars, settings forms, or contact portals."
category: forms-input-design
version: "1.0.0"
author: "uidex Curators"
license: MIT
status: published
compatibility: ["Cursor", "Claude Code", "Claude Desktop", "VS Code", "Windsurf", "Antigravity"]
tags: ["forms", "validation", "search", "inputs", "zod"]
source: https://github.com/Rey004/UIDex/tree/main/content/skills/forms-input-design
---

## Core Principles

1. **Always Pair Inputs with Explicit Labels:**
   - Every `<input>`, `<select>`, and `<textarea>` must have a `<label htmlFor>` or `aria-label` (never rely on placeholders alone).
2. **Search Ergonomics:**
   - Use `type="search"` with `enterKeyHint="search"` on mobile so virtual keyboards expose an immediate Search action.
   - Debounce live query updates (`200–280ms`), provide a clear `X` reset button, and keep URL search parameters as the single source of truth.
3. **Constructive Validation & Recovery:**
   - Validate with shared schemas on both client and server; highlight specific invalid fields inline and preserve user input on network/validation failure.
   - Disable submit buttons cleanly with a clear `"Submitting..."` state to prevent duplicate submissions.
