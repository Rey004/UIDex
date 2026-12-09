import { z } from "zod";
import { CATEGORIES } from "@/lib/types/library";
import { SKILL_CATEGORIES } from "@/lib/types/skill";

const categorySlugSet = new Set(CATEGORIES.map((c) => c.slug));
const skillCategorySlugSet = new Set(SKILL_CATEGORIES.map((c) => c.slug));

const optionalHttpUrl = z
  .union([
    z.literal(""),
    z.null(),
    z
      .string()
      .trim()
      .url("Must be a valid URL")
      .refine(
        (val) => val.startsWith("https://") || val.startsWith("http://"),
        "URL must use http or https"
      ),
  ])
  .optional()
  .transform((val) => {
    if (!val) return null;
    return val;
  });

export const extractRequestSchema = z.object({
  url: z
    .string()
    .trim()
    .min(4, "Please provide a valid URL")
    .max(500, "URL is too long")
    .refine(
      (val) => val.startsWith("https://") || val.startsWith("http://"),
      "URL must start with http:// or https://"
    ),
});

export const libraryInputSchema = z.object({
  name: z.string().trim().min(2, "Name is required").max(80),
  slug: z
    .string()
    .trim()
    .min(2, "Slug is required")
    .max(80)
    .regex(/^[a-z0-9-]+$/, "Slug must contain lowercase letters, numbers, and hyphens"),
  tagline: z.string().trim().min(4, "Tagline is required").max(160),
  description: z.string().trim().min(15, "Description must be at least 15 characters").max(1200),
  websiteUrl: z
    .string()
    .trim()
    .url("Valid website URL is required")
    .refine(
      (val) => val.startsWith("https://") || val.startsWith("http://"),
      "Website URL must use http or https"
    ),
  docsUrl: optionalHttpUrl,
  githubUrl: optionalHttpUrl,
  ogImageUrl: optionalHttpUrl,
  twitterImageUrl: optionalHttpUrl,
  logoUrl: optionalHttpUrl,
  categories: z
    .array(z.string().trim())
    .min(1, "Select at least one category")
    .max(4)
    .refine(
      (items) => items.every((item) => categorySlugSet.has(item)),
      "Invalid category slug"
    ),
  frameworks: z.array(z.string().trim().min(1).max(40)).min(1, "Select at least one framework").max(8),
  styling: z.array(z.string().trim().min(1).max(40)).min(1, "Select at least one styling technology").max(8),
  pricing: z.enum(["free", "freemium", "paid"]),
  license: z
    .union([z.literal(""), z.null(), z.string().trim().max(40)])
    .optional()
    .transform((val) => (val ? val : null)),
  features: z
    .array(z.string().trim().min(2).max(120))
    .max(8)
    .optional()
    .default([]),
  tags: z
    .array(z.string().trim().min(1).max(40))
    .max(16)
    .optional()
    .default([]),
  verified: z.boolean().optional().default(true),
  installCommand: z
    .union([z.literal(""), z.null(), z.string().trim().max(240)])
    .optional()
    .transform((val) => (val ? val : null)),
  featured: z.boolean().optional().default(false),
  status: z.enum(["published", "draft", "archived"]).optional().default("published"),
  placementTier: z
    .enum(["standard", "featured", "sponsored"])
    .optional()
    .default("standard"),
});

export const libraryPatchSchema = libraryInputSchema.partial();

export const submissionSchema = z.object({
  type: z.enum(["submission", "owner_update", "owner_removal"]).default("submission"),
  libraryName: z.string().trim().min(2, "Library name is required").max(100),
  websiteUrl: z
    .string()
    .trim()
    .url("Please enter a valid website URL")
    .refine(
      (val) => val.startsWith("https://") || val.startsWith("http://"),
      "URL must start with http:// or https://"
    ),
  targetLibrarySlug: z
    .union([z.literal(""), z.null(), z.string().trim().max(80)])
    .optional()
    .transform((val) => (val ? val : null)),
  categories: z.array(z.string().trim()).max(4).optional().default([]),
  description: z
    .string()
    .trim()
    .min(10, "Please provide a brief description or details (min 10 characters)")
    .max(1500),
  submitterName: z
    .union([z.literal(""), z.null(), z.string().trim().max(80)])
    .optional()
    .transform((val) => (val ? val : null)),
  submitterEmail: z.string().trim().email("Please enter a valid email address").max(160),
  relationship: z.enum(["creator", "maintainer", "community"]).default("community"),
  notes: z
    .union([z.literal(""), z.null(), z.string().trim().max(1500)])
    .optional()
    .transform((val) => (val ? val : null)),
});

export const bookmarkTelemetrySchema = z.object({
  action: z.enum(["add", "remove"]),
});

export const skillInputSchema = z.object({
  name: z.string().trim().min(2).max(80),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(80)
    .regex(/^[a-z0-9-]+$/),
  description: z.string().trim().min(10).max(500),
  whenToUse: z.string().trim().min(10).max(500),
  category: z
    .string()
    .trim()
    .refine((val) => skillCategorySlugSet.has(val), "Invalid skill category"),
  tags: z.array(z.string().trim().min(1).max(40)).min(1).max(12),
  instructions: z.string().trim().min(50).max(30000),
  references: z
    .array(
      z.object({
        filename: z.string().trim().min(3).max(80),
        title: z.string().trim().min(2).max(100),
        content: z.string().trim().min(20).max(20000),
      })
    )
    .optional()
    .default([]),
  author: z.string().trim().min(2).max(80).default("uidex Curators"),
  version: z.string().trim().min(1).max(24).default("1.0.0"),
  compatibility: z.array(z.string().trim().min(1).max(40)).min(1).max(10),
  sourceUrl: optionalHttpUrl,
  license: z.string().trim().min(1).max(40).default("MIT"),
  status: z.enum(["published", "draft"]).default("published"),
});

export const compareLibrariesQuerySchema = z.object({
  slugs: z
    .array(z.string().trim().min(1).max(80))
    .min(1, "Provide at least 1 library slug or identifier")
    .max(5, "Compare up to 5 libraries at a time"),
});
