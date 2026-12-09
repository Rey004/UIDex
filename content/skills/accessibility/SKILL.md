---
name: accessibility
title: "Frontend Accessibility (WCAG AA+)"
description: "Guarantee keyboard navigability, accessible contrast, semantic landmarks, screen-reader labels, and focus management across interactive web UIs."
whenToUse: "Use on every interactive UI feature—especially custom navigation drawers, modals, carousels, icon buttons, and data filters."
category: accessibility
version: "1.0.0"
author: "uidex Curators"
license: MIT
status: published
compatibility: ["Cursor", "Claude Code", "Claude Desktop", "VS Code", "Windsurf", "Antigravity"]
tags: ["accessibility", "a11y", "wcag", "aria", "keyboard"]
source: https://github.com/Rey004/UIDex/tree/main/content/skills/accessibility
---

## Core Principles

1. **Keyboard & Focus Parity:**
   - Every clickable control must be a native `<button>` or `<a>` with visible focus indication. Never use clickable `<div>` without keyboard semantics.
   - Support `Escape` to close menus, popups, and dialogs; toggle `tabIndex={-1}` and `aria-hidden` on closed drawers so hidden links never trap Tab focus.
2. **Contrast & Non-Color Signals:**
   - Maintain `>= 4.5:1` contrast for body text and `>= 3:1` for large headings and UI borders/icons.
   - Pair active color states with shape/size/label changes (e.g., active tab indicator width + `aria-selected="true"`).
3. **Semantic Structure & Live Feedback:**
   - Use `role="status"` on async loaders, `role="dialog"` on popups, `aria-expanded` + `aria-controls` on menu toggles, and descriptive `aria-label` on icon-only buttons.
