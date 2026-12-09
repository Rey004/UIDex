export type SkillStatus = "published" | "draft";

export interface SkillCategoryMeta {
  slug: string;
  label: string;
  shortLabel: string;
  description: string;
  symbol: string;
}

export const SKILL_CATEGORIES: SkillCategoryMeta[] = [
  {
    slug: "dashboard-design",
    label: "Dashboard Design",
    shortLabel: "Dashboards",
    description:
      "Data-dense layouts, KPI hierarchies, sidebars, and analytical tables.",
    symbol: "◫",
  },
  {
    slug: "landing-page-design",
    label: "Landing Page Design",
    shortLabel: "Landing Pages",
    description:
      "Hero pacing, editorial narrative sections, proof blocks, and CTAs.",
    symbol: "◈",
  },
  {
    slug: "typography",
    label: "Typography",
    shortLabel: "Typography",
    description:
      "Modular type scales, measure control, font pairings, and tabular numerals.",
    symbol: "#",
  },
  {
    slug: "responsive-design",
    label: "Responsive Design",
    shortLabel: "Responsive",
    description:
      "Fluid breakpoints, mobile-first navigation, touch targets, and grids.",
    symbol: "⊞",
  },
  {
    slug: "micro-interactions",
    label: "Micro-interactions",
    shortLabel: "Interactions",
    description:
      "Purposeful transitions, hover/focus feedback, and reduced-motion rules.",
    symbol: "⇝",
  },
  {
    slug: "forms-input-design",
    label: "Forms & Input Design",
    shortLabel: "Forms & Inputs",
    description:
      "Clear validation, inline hints, multi-step flows, and error recovery.",
    symbol: "▤",
  },
  {
    slug: "design-systems",
    label: "Design Systems",
    shortLabel: "Systems",
    description:
      "Semantic tokens, component APIs, elevation rules, and theme parity.",
    symbol: "◇",
  },
  {
    slug: "accessibility",
    label: "Accessibility",
    shortLabel: "Accessibility",
    description:
      "WCAG contrast, keyboard focus trapping, ARIA landmarks, and screen readers.",
    symbol: "✦",
  },
];

export const SKILL_COMPATIBILITY_TOOLS = [
  "Cursor",
  "Claude Code",
  "Claude Desktop",
  "VS Code",
  "Windsurf",
  "Antigravity",
] as const;

export interface DesignSkillReference {
  filename: string;
  title: string;
  content: string;
}

export interface DesignSkillRecord {
  id: string;
  name: string;
  slug: string;
  description: string;
  whenToUse: string;
  category: string;
  tags: string[];
  instructions: string;
  references: DesignSkillReference[];
  author: string;
  version: string;
  compatibility: string[];
  sourceUrl: string | null;
  license: string;
  status: SkillStatus;
  createdAt: string;
  updatedAt: string;
}

export interface SkillQueryParams {
  q?: string;
  category?: string;
  tags?: string | string[];
  compatibility?: string;
  sort?: "alpha" | "category" | "version";
  page?: number;
  limit?: number;
}

export function getSkillCategoryMeta(
  slug: string
): SkillCategoryMeta | undefined {
  return SKILL_CATEGORIES.find((c) => c.slug === slug);
}

