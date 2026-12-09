export type PricingTier = "free" | "freemium" | "paid";

export type LibraryStatus = "published" | "draft" | "archived";

export type PlacementTier = "standard" | "featured" | "sponsored";

export interface CategoryMeta {
  slug: string;
  label: string;
  shortLabel: string;
  description: string;
  symbol: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    slug: "ui-components",
    label: "Component Libraries",
    shortLabel: "Components",
    description: "Accessible primitives, interactive widgets, and full UI kits.",
    symbol: "⊞",
  },
  {
    slug: "design-systems",
    label: "Design Systems",
    shortLabel: "Systems",
    description: "Cohesive multi-brand tokens, guidelines, and enterprise UI.",
    symbol: "◈",
  },
  {
    slug: "animation",
    label: "Animation & Motion",
    shortLabel: "Motion",
    description: "Physics springs, scroll choreography, and micro-interactions.",
    symbol: "⇝",
  },
  {
    slug: "icons",
    label: "Icon Sets",
    shortLabel: "Icons",
    description: "Crisp SVG icon families, duotone packs, and glyph systems.",
    symbol: "✦",
  },
  {
    slug: "css-styling",
    label: "CSS & Styling",
    shortLabel: "CSS & Tokens",
    description: "Utility frameworks, zero-runtime styling, and CSS engines.",
    symbol: "#",
  },
  {
    slug: "data-viz",
    label: "Charts & Data Viz",
    shortLabel: "Data Viz",
    description: "Composable charts, dashboards, and interactive data plots.",
    symbol: "◫",
  },
  {
    slug: "forms-inputs",
    label: "Forms & Tables",
    shortLabel: "Forms & Data",
    description: "Headless tables, schema validation, and complex inputs.",
    symbol: "▤",
  },
  {
    slug: "3d-webgl",
    label: "3D & WebGL",
    shortLabel: "3D & Canvas",
    description: "WebGL scenes, shaders, spatial UI, and creative canvases.",
    symbol: "◇",
  },
  {
    slug: "inspirations",
    label: "UI & Portfolio Inspiration",
    shortLabel: "Inspirations",
    description: "Curated UI galleries, landing page patterns, motion reels, and portfolio showcases.",
    symbol: "✧",
  },
];

export const FRAMEWORKS = [
  "React",
  "Next.js",
  "Vue",
  "Svelte",
  "Angular",
  "Solid",
  "Vanilla JS",
  "Web Components",
  "Framework-agnostic",
] as const;

export const STYLING_OPTIONS = [
  "Tailwind CSS",
  "Headless / Unstyled",
  "CSS-in-JS",
  "CSS Variables",
  "CSS Modules",
  "Zero-Runtime CSS",
  "SCSS / Sass",
  "SVG / Canvas",
] as const;

export const PRICING_OPTIONS: { value: PricingTier; label: string }[] = [
  { value: "free", label: "Free / Open Source" },
  { value: "freemium", label: "Freemium" },
  { value: "paid", label: "Paid / Commercial" },
];

export interface LibraryRecord {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  websiteUrl: string;
  normalizedUrl: string;
  docsUrl: string | null;
  documentationUrl: string | null;
  githubUrl: string | null;
  ogImageUrl: string | null;
  twitterImageUrl: string | null;
  logoUrl: string | null;
  coverImageUrl: string | null;
  categories: string[];
  frameworks: string[];
  styling: string[];
  pricing: PricingTier;
  license: string | null;
  features: string[];
  tags: string[];
  verified: boolean;
  installCommand: string | null;
  featured: boolean;
  status: LibraryStatus;
  placementTier: PlacementTier;
  views: number;
  bookmarksCount: number;
  popularityScore: number;
  createdAt: string;
  updatedAt: string;
}

export interface LibraryQueryParams {
  q?: string;
  category?: string;
  framework?: string;
  styling?: string;
  pricing?: string;
  tags?: string | string[];
  sort?: "recent" | "popular" | "alpha";
  page?: number;
  limit?: number;
}

export type SubmissionType = "submission" | "owner_update" | "owner_removal";
export type SubmissionStatus = "pending" | "approved" | "rejected" | "resolved";

export interface SubmissionRecord {
  id: string;
  type: SubmissionType;
  libraryName: string;
  websiteUrl: string;
  normalizedUrl: string;
  targetLibrarySlug: string | null;
  categories: string[];
  description: string;
  submitterName: string | null;
  submitterEmail: string;
  relationship: "creator" | "maintainer" | "community";
  notes: string | null;
  status: SubmissionStatus;
  createdAt: string;
  updatedAt: string;
}

export interface ExtractedMetadata {
  inputUrl: string;
  finalUrl: string;
  normalizedUrl: string;
  suggestedSlug: string;
  name: string;
  title: string;
  description: string;
  ogImageUrl: string | null;
  twitterImageUrl: string | null;
  logoUrl: string | null;
  coverImageUrl: string | null;
  docsUrl: string | null;
  githubUrl: string | null;
  duplicate: {
    id: string;
    slug: string;
    name: string;
  } | null;
}

export function resolveCoverImage(input: {
  ogImageUrl?: string | null;
  twitterImageUrl?: string | null;
  logoUrl?: string | null;
}): string | null {
  return input.ogImageUrl || input.twitterImageUrl || input.logoUrl || null;
}

export function getCategoryMeta(slug: string): CategoryMeta | undefined {
  return CATEGORIES.find((cat) => cat.slug === slug);
}

export function getPricingLabel(pricing: PricingTier): string {
  return (
    PRICING_OPTIONS.find((item) => item.value === pricing)?.label ??
    "Free / Open Source"
  );
}
