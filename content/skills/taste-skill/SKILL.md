---
name: taste-skill
title: Taste Skill
description: High-taste frontend architecture rules that guide LLMs away from generic templates toward editorial layouts, rhythm, and restraint.
whenToUse: Use when prompting LLMs to build landing pages, product showcases, portfolios, or custom web apps requiring strong visual taste.
category: landing-page-design
tags: [taste, editorial, layout, llm-rules, frontend-craft]
author: Leonxlnx
version: 1.0.0
compatibility: [Cursor, Claude Code, Claude Desktop, VS Code, Windsurf, Antigravity]
source: https://github.com/Leonxlnx
license: MIT
status: published
---

# Taste Skill

Prevent default AI layout habits and steer every generated UI toward deliberate composition, editorial pacing, and clean spatial balance.

## Core Rules

1. **Above-the-Fold Composition**
   - Lead with a clear, asymmetric or centered focal point—headline, crisp value proposition, and one clear primary action.
   - Pair hero typography with a single purposeful visual anchor rather than floating decorative clutter.
2. **Editorial Pacing & Whitespace**
   - Alternate density across sections: pair dense scannable lists or grids with calm open breathing room.
   - Align containers to a strict max-width grid (`max-w-5xl` or `max-w-6xl`) and keep horizontal alignment consistent down the page.
3. **Purposeful Motion & Feedback**
   - Animate state transitions smoothly (`180ms–320ms` ease-out) and keep motion functional—never distract from reading.
   - Respect `prefers-reduced-motion` across all keyframe and scroll animations.
4. **Component Restraint**
   - Avoid unnecessary badges, redundant pills, or decorative status dots where plain clear text communicates better.
   - Keep forms, filters, and action bars compact and keyboard-accessible.

## Anti-Patterns to Avoid

- Repeating identical card layouts back-to-back down the entire page.
- Low-contrast placeholder text or overly busy background patterns behind body copy.
- Mixing conflicting font families or inconsistent heading scales.

## Verification Checklist

- [ ] Section spacing, margins, and container widths align down the page.
- [ ] Typography scales cleanly from mobile (`375px`) to wide desktop (`1440px`).
- [ ] Interactive controls provide clear feedback without visual clutter.
