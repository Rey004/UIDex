---
name: vercel-web-design-guidelines
title: Vercel Web Design Guidelines
description: Practical web interface, accessibility, interaction, and UX engineering standards modeled after modern Vercel web guidelines.
whenToUse: Use when auditing or building production web interfaces for keyboard accessibility, form ergonomics, typography, and resilient interactions.
category: accessibility
tags: [guidelines, ux, accessibility, forms, interaction-design]
author: Vercel Labs Agent Skills
version: 1.0.0
compatibility: [Cursor, Claude Code, Claude Desktop, VS Code, Windsurf, Antigravity]
source: https://github.com/vercel-labs/agent-skills
license: MIT
status: published
---

# Vercel Web Design Guidelines

Engineering-focused UI and UX rules for building fast, accessible, and resilient web interfaces.

## Core Guidelines

1. **Keyboard & Focus Accessibility**
   - Every interactive element must be reachable via `Tab` and display a crisp `:focus-visible` indicator.
   - Modals, drawers, and popovers must support `Escape` dismissal and restore focus cleanly.
   - Use semantic HTML (`<button>`, `<a href>`, `<nav>`, `<main>`) before adding ARIA overrides.
2. **Forms & Input Ergonomics**
   - Always pair inputs with visible `<label>` elements and `enterKeyHint` / `type` hints for mobile keyboards.
   - Keep submit buttons enabled or clearly indicate pending states; validate inline with helpful, specific error messages.
   - Preserve user input on error—never wipe a form after a failed submission.
3. **Resilient Layout & Media**
   - Reserve dimensions or aspect ratios for images, avatars, and async sections to prevent Cumulative Layout Shift (CLS).
   - Handle empty states, loading skeletons, and long/overflowing text cleanly (`truncate`, `min-w-0`).
4. **Fast, Honest Feedback**
   - Show immediate visual feedback on clicks, copies, and state toggles (`Copied`, loading spinners, optimistic UI where safe).
   - Never fake metrics or block scrolling without clear user intent.

## Verification Checklist

- [ ] Full keyboard navigation (`Tab`, `Shift+Tab`, `Enter`, `Escape`) works on every interactive flow.
- [ ] Text and interactive icons meet WCAG AA contrast ratios (`4.5:1` / `3:1`).
- [ ] Images and async containers preserve layout stability during load.
- [ ] URLs, search params, and browser back/forward navigation behave predictably.
