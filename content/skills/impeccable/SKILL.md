---
name: impeccable
title: Impeccable Design Craft
description: Eliminate generic AI slop with deliberate visual polish, intentional spacing, subtle surface depth, and cohesive design tokens.
whenToUse: Use when refining UI prototypes, SaaS interfaces, or marketing sites that feel flat, generic, or overly templated.
category: design-systems
tags: [polish, aesthetics, visual-craft, ui-quality, anti-slop]
author: Impeccable Contributors
version: 1.0.0
compatibility: [Cursor, Claude Code, Claude Desktop, VS Code, Windsurf, Antigravity]
source: https://impeccable.style
license: MIT
status: published
---

# Impeccable Design Craft

Give AI-generated interfaces the restraint, visual hierarchy, and surface discipline of hand-crafted product design.

## Core Principles

1. **Intentional Hierarchy Over Visual Noise**
   - Limit each viewport to one primary focal action and clear secondary hierarchy.
   - Use weight, contrast, and spacing before adding extra borders, badges, or background cards.
2. **Restrained Color & Surface Tokens**
   - Anchor pages in 1–2 neutral canvas/surface levels (`#FAFBFD` / `#FFFFFF` or clean dark surfaces) plus a single semantic accent color.
   - Avoid multi-color rainbow gradients, harsh neon glows, and competing CTA hues on the same view.
3. **Micro-Typography Discipline**
   - Keep body copy between `14px` and `16px` with `1.5–1.65` line height and max measure `60ch–72ch`.
   - Use monospace / tabular numerals for metrics, counts, timestamps, and code identifiers.
4. **Crisp Borders, Shadows & Radius Scale**
   - Stick to consistent border radii (`8px` chips, `12px` controls, `16px–24px` containers) and subtle `1px` hairline borders.
   - Use soft, directional elevation shadows rather than heavy blur-radius drops.

## Anti-Patterns to Avoid

- Stacked nested cards with borders inside borders on every section.
- Generic 3-column icon-emoji feature grids with identical boilerplate copy.
- Oversized padding inside compact toolbars, status pills, and navigation headers.
- Unbalanced vertical spacing between unrelated sections.

## Verification Checklist

- [ ] Primary CTA and headline are immediately distinguishable at a glance.
- [ ] All cards share consistent radius, padding scale, and border contrast.
- [ ] Hover, focus-visible, and active states feel crisp without layout shift.
- [ ] Copy is concise, specific to the product, and free of filler buzzwords.
