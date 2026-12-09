import fs from "node:fs";
import path from "node:path";
import type { PricingTier } from "../src/lib/types/library";

function loadEnvFiles() {
  for (const name of [".env.local", ".env"]) {
    const envPath = path.resolve(process.cwd(), name);
    if (!fs.existsSync(envPath)) continue;
    const content = fs.readFileSync(envPath, "utf8");
    for (const line of content.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eqIndex = trimmed.indexOf("=");
      if (eqIndex === -1) continue;
      const key = trimmed.slice(0, eqIndex).trim();
      const val = trimmed.slice(eqIndex + 1).trim().replace(/^["']|["']$/g, "");
      if (!process.env[key]) {
        process.env[key] = val;
      }
    }
  }
}

loadEnvFiles();

interface CuratedEntry {
  url: string;
  slug: string;
  name: string;
  tagline: string;
  fallbackDescription: string;
  categories: string[];
  frameworks: string[];
  styling: string[];
  pricing: PricingTier;
  license: string | null;
  features: string[];
  featured: boolean;
  fallbackOgImage?: string;
  fallbackLogo?: string;
  fallbackDocs?: string;
  fallbackGithub?: string;
}

const REQUESTED_LIBRARIES: CuratedEntry[] = [
  {
    url: "https://beui.dev/",
    slug: "beui",
    name: "Beui",
    tagline: "Open-source animated components for React, Next.js, and React Native.",
    fallbackDescription:
      "Free, open-source animated components for React, Next.js and React Native built with Motion, Tailwind CSS, and Reanimated, installable via the shadcn CLI.",
    categories: ["ui-components", "animation"],
    frameworks: ["React", "Next.js"],
    styling: ["Tailwind CSS"],
    pricing: "free",
    license: "MIT",
    features: [
      "Animated UI components via shadcn CLI",
      "Built with Motion & Tailwind CSS",
      "Supports React, Next.js & React Native",
      "AI-agent friendly documentation",
    ],
    featured: false,
    fallbackOgImage: "https://beui.dev/og/cards/default.png",
    fallbackLogo: "https://beui.dev/beui-mark.png",
    fallbackDocs: "https://beui.dev/docs/ai-agents",
    fallbackGithub: "https://github.com/starc007/ui-components",
  },
  {
    url: "https://affectui.com",
    slug: "affectui",
    name: "affectUI",
    tagline: "Agent-ready React components, screens, and blocks for AI products.",
    fallbackDescription:
      "Agent-ready React components, screens and blocks for AI products and SaaS. Single-file copy-paste architecture with minimal dependencies.",
    categories: ["ui-components", "design-systems"],
    frameworks: ["React", "Next.js"],
    styling: ["Tailwind CSS"],
    pricing: "freemium",
    license: "Commercial",
    features: [
      "Single-file self-contained components",
      "AI product & SaaS screen blocks",
      "Works seamlessly with coding agents",
      "Zero external bloat",
    ],
    featured: false,
    fallbackOgImage: "https://www.affectui.com/og.jpg?v=3",
    fallbackLogo: "https://www.affectui.com/favicon.svg",
    fallbackDocs: "https://www.affectui.com/docs/introduction",
  },
  {
    url: "https://libraries.dev",
    slug: "libraries-dev",
    name: "Libraries.dev",
    tagline: "UI effect libraries and on-device ML models ready for coding agents.",
    fallbackDescription:
      "UI effect libraries and on-device ML models ready for apps and AI agents, including animated borders, thinking indicators, voice visualizers, and liquid metal effects.",
    categories: ["animation", "ui-components"],
    frameworks: ["React", "Vanilla JS"],
    styling: ["Tailwind CSS", "SVG / Canvas"],
    pricing: "free",
    license: "MIT",
    features: [
      "Animated borders, shaders & voice visualizers",
      "Thinking indicators & magnet tracking",
      "Supports React, SwiftUI & React Native",
      "Agent-ready installation workflows",
    ],
    featured: false,
    fallbackOgImage: "https://libraries.dev/assets/og-image.jpg?v=2",
    fallbackLogo: "https://libraries.dev/assets/favicon.svg",
    fallbackGithub: "https://github.com/Jakubantalik/Libraries.dev",
  },
  {
    url: "https://reactbits.dev",
    slug: "react-bits",
    name: "React Bits",
    tagline: "Animated React components for text, backgrounds, cards, and interactions.",
    fallbackDescription:
      "Free, open-source collection of creative animated React components for kinetic typography, shader backgrounds, interactive cards, and micro-interactions.",
    categories: ["animation", "ui-components"],
    frameworks: ["React", "Next.js"],
    styling: ["Tailwind CSS", "CSS Variables"],
    pricing: "free",
    license: "MIT",
    features: [
      "Interactive kinetic text & shader backgrounds",
      "Live customizable demo controls",
      "Tailwind CSS & plain CSS variants",
      "Copy-paste source or CLI install",
    ],
    featured: true,
    fallbackOgImage: "https://reactbits.dev/og.jpg",
    fallbackLogo: "https://reactbits.dev/apple-touch-icon.png",
    fallbackGithub: "https://github.com/DavidHDev/react-bits",
  },
  {
    url: "https://pro.magicui.design",
    slug: "magic-ui-pro",
    name: "Magic UI Pro",
    tagline: "Premium animated templates and UI blocks built on Magic UI.",
    fallbackDescription:
      "Production-ready landing page templates, startup kits, and animated React UI blocks powered by Tailwind CSS and Motion.",
    categories: ["ui-components", "animation"],
    frameworks: ["React", "Next.js"],
    styling: ["Tailwind CSS"],
    pricing: "paid",
    license: "Commercial",
    features: [
      "Full Next.js & Tailwind CSS templates",
      "50+ animated marketing & SaaS blocks",
      "Built on Motion & shadcn/ui conventions",
      "Commercial team licensing",
    ],
    featured: false,
    fallbackOgImage: "https://pro.magicui.design/og",
    fallbackLogo: "https://pro.magicui.design/favicon.ico",
    fallbackDocs: "https://pro.magicui.design/templates",
    fallbackGithub: "https://github.com/magicuidesign/magicui",
  },
  {
    url: "https://ui.aceternity.com",
    slug: "aceternity-ui",
    name: "Aceternity UI",
    tagline: "200+ copy-paste animated React components, blocks, and templates.",
    fallbackDescription:
      "Trending React component library featuring 200+ copy-paste animated components, bento grids, 3D cards, and landing page templates built with Tailwind CSS and Motion.",
    categories: ["animation", "ui-components"],
    frameworks: ["React", "Next.js"],
    styling: ["Tailwind CSS"],
    pricing: "freemium",
    license: "MIT",
    features: [
      "200+ copy-paste animated React blocks",
      "3D perspective cards & spotlight effects",
      "CLI & MCP server workflow support",
      "Pro component & template tiers",
    ],
    featured: true,
    fallbackOgImage: "https://ui.aceternity.com/banner.png",
    fallbackLogo: "https://ui.aceternity.com/apple-icon.png",
    fallbackDocs: "https://ui.aceternity.com/docs",
  },
  {
    url: "https://21st.dev",
    slug: "21st-dev",
    name: "21st.dev",
    tagline: "12,000+ hand-crafted React and Tailwind components by design engineers.",
    fallbackDescription:
      "Curated marketplace and registry of 12,000+ hand-crafted React and Tailwind CSS components, templates, and shadcn themes with live previews and one-command install.",
    categories: ["ui-components", "design-systems"],
    frameworks: ["React", "Next.js"],
    styling: ["Tailwind CSS"],
    pricing: "freemium",
    license: "Mixed / MIT",
    features: [
      "12,000+ community & engineer-crafted components",
      "Live interactive component previews",
      "One-command shadcn CLI & AI agent installs",
      "Curated themes and templates",
    ],
    featured: true,
    fallbackOgImage: "https://21st.dev/opengraph-image.png",
    fallbackLogo: "https://21st.dev/apple-touch-icon.png",
  },
  {
    url: "https://motion-primitives.com",
    slug: "motion-primitives",
    name: "Motion-Primitives",
    tagline: "Open-source animated UI kit built for React, Next.js, and Tailwind CSS.",
    fallbackDescription:
      "Open-source UI kit of thoughtfully crafted motion primitives—text effects, morphing dialogs, carousels, and animated toolbars—built with Motion and Tailwind CSS.",
    categories: ["animation", "ui-components"],
    frameworks: ["React", "Next.js"],
    styling: ["Tailwind CSS"],
    pricing: "freemium",
    license: "MIT",
    features: [
      "Copy-paste animated React primitives",
      "Text effects, morphing dialogs & dock UI",
      "Built on Motion & Tailwind CSS",
      "Clean TypeScript source code",
    ],
    featured: false,
    fallbackOgImage: "https://motion-primitives.com/opengraph-image.jpg",
    fallbackLogo: "https://motion-primitives.com/icon.ico",
    fallbackDocs: "https://motion-primitives.com/docs/text-effect",
    fallbackGithub: "https://github.com/ibelick/motion-primitives",
  },
  {
    url: "https://cult-ui.com",
    slug: "cult-ui",
    name: "Cult UI",
    tagline: "Open-source shadcn UI components, animated blocks, and full templates.",
    fallbackDescription:
      "Crafted shadcn/ui compatible components, animated interactive blocks, and full Next.js TypeScript templates you can copy-paste directly into your app.",
    categories: ["ui-components", "animation"],
    frameworks: ["React", "Next.js"],
    styling: ["Tailwind CSS"],
    pricing: "freemium",
    license: "MIT",
    features: [
      "shadcn/ui compatible copy-paste blocks",
      "Dynamic Island & texture card primitives",
      "Built with React, TypeScript & Motion",
      "Pro blocks & full-stack templates",
    ],
    featured: false,
    fallbackOgImage: "https://www.cult-ui.com/og",
    fallbackLogo: "https://www.cult-ui.com/apple-touch-icon.png",
    fallbackDocs: "https://www.cult-ui.com/docs/components/dynamic-island",
    fallbackGithub: "https://github.com/nolly-studio/cult-ui",
  },
  {
    url: "https://animate-ui.com",
    slug: "animate-ui",
    name: "Animate UI",
    tagline: "Animated drop-in primitives for Radix UI, Base UI, and React Aria.",
    fallbackDescription:
      "Open-source animated distribution of drop-in primitives for Radix UI, Base UI, and React Aria built with Motion so existing shadcn/ui components animate effortlessly.",
    categories: ["animation", "ui-components"],
    frameworks: ["React", "Next.js"],
    styling: ["Tailwind CSS", "Headless / Unstyled"],
    pricing: "free",
    license: "MIT",
    features: [
      "Drop-in animated replacements for Radix & Base UI",
      "Compatible with shadcn CLI registry",
      "Smooth Motion-powered micro-interactions",
      "100% open-source TypeScript components",
    ],
    featured: false,
    fallbackOgImage: "https://animate-ui.com/og-image.png?v=2",
    fallbackLogo: "https://animate-ui.com/apple-touch-icon.png",
    fallbackDocs: "https://animate-ui.com/docs",
    fallbackGithub: "https://github.com/imskyleen/animate-ui",
  },
  {
    url: "https://ui.wensity.com/",
    slug: "wensity-ui",
    name: "Wensity UI",
    tagline: "React & Next.js components, blocks, icons, and background studio tools.",
    fallbackDescription:
      "Free and premium React and Next.js components, UI primitives, blocks, templates, and icons for Tailwind CSS, paired with a background studio and design utilities.",
    categories: ["ui-components", "design-systems"],
    frameworks: ["React", "Next.js"],
    styling: ["Tailwind CSS"],
    pricing: "freemium",
    license: "Mixed",
    features: [
      "React & Next.js UI primitives and blocks",
      "Built-in background & pattern studio",
      "Tailwind CSS utility architecture",
      "Templates and vector icon assets",
    ],
    featured: false,
    fallbackOgImage: "https://ui.wensity.com/og/wensity-ui-og.jpg",
    fallbackLogo: "https://ui.wensity.com/icon.svg",
    fallbackDocs: "https://ui.wensity.com/docs/getting-started",
  },
  {
    url: "https://bencho.dev/",
    slug: "bencho",
    name: "Bencho",
    tagline: "Live, tweakable interactive UI components and micro-interactions for React.",
    fallbackDescription:
      "Interactive UI components and tactile micro-interactions for React that you can tweak live in the browser and copy directly into your codebase.",
    categories: ["ui-components", "animation"],
    frameworks: ["React", "Next.js"],
    styling: ["Tailwind CSS"],
    pricing: "freemium",
    license: "Commercial",
    features: [
      "Live interactive parameter tweaking",
      "Tactile micro-interactions for React",
      "Clean copy-paste component code",
      "Crafted for modern product interfaces",
    ],
    featured: false,
    fallbackOgImage: "https://bencho.dev/share-cover-ring.png",
    fallbackLogo: "https://bencho.dev/apple-touch-icon.png",
    fallbackDocs: "https://bencho.dev/docs",
  },
];

async function main() {
  const { fetchAndExtractMetadata } = await import(
    "../src/lib/extractor/metadata"
  );
  const { getCollection } = await import("../src/lib/db/mongodb");
  const { normalizeUrl } = await import("../src/lib/extractor/url-safety");
  const { resolveCoverImage } = await import("../src/lib/types/library");

  const col = await getCollection("libraries");

  console.log("1) Extracting & upserting 12 requested libraries...");
  const extractedNew = await Promise.allSettled(
    REQUESTED_LIBRARIES.map(async (item) => {
      let meta = null;
      try {
        meta = await fetchAndExtractMetadata(item.url);
      } catch {
        meta = null;
      }

      const websiteUrl = meta?.finalUrl ?? item.url;
      const normalized = normalizeUrl(websiteUrl);
      const ogImageUrl = meta?.ogImageUrl ?? item.fallbackOgImage ?? null;
      const twitterImageUrl =
        meta?.twitterImageUrl ?? ogImageUrl ?? item.fallbackOgImage ?? null;
      const logoUrl = meta?.logoUrl ?? item.fallbackLogo ?? null;
      const coverImageUrl = resolveCoverImage({
        ogImageUrl,
        twitterImageUrl,
        logoUrl,
      });

      const now = new Date();
      const existing = await col.findOne({
        $or: [{ slug: item.slug }, { normalizedUrl: normalized }],
      });

      if (existing) {
        await col.updateOne(
          { _id: existing._id },
          {
            $set: {
              name: item.name,
              tagline: item.tagline,
              description: meta?.description || item.fallbackDescription,
              websiteUrl,
              normalizedUrl: normalized,
              docsUrl: meta?.docsUrl ?? item.fallbackDocs ?? existing.docsUrl ?? null,
              githubUrl:
                meta?.githubUrl ?? item.fallbackGithub ?? existing.githubUrl ?? null,
              ogImageUrl,
              twitterImageUrl,
              logoUrl,
              coverImageUrl,
              categories: item.categories,
              frameworks: item.frameworks,
              styling: item.styling,
              pricing: item.pricing,
              license: item.license,
              features: item.features,
              featured: item.featured,
              updatedAt: now,
            },
          }
        );
        return `UPDATED: ${item.name} (og=${Boolean(ogImageUrl)}, logo=${Boolean(logoUrl)})`;
      } else {
        await col.insertOne({
          slug: item.slug,
          name: item.name,
          tagline: item.tagline,
          description: meta?.description || item.fallbackDescription,
          websiteUrl,
          normalizedUrl: normalized,
          docsUrl: meta?.docsUrl ?? item.fallbackDocs ?? null,
          githubUrl: meta?.githubUrl ?? item.fallbackGithub ?? null,
          ogImageUrl,
          twitterImageUrl,
          logoUrl,
          coverImageUrl,
          categories: item.categories,
          frameworks: item.frameworks,
          styling: item.styling,
          pricing: item.pricing,
          license: item.license,
          features: item.features,
          featured: item.featured,
          status: "published",
          placementTier: item.featured ? "featured" : "standard",
          views: 120,
          bookmarksCount: 24,
          popularityScore: 120 + 24 * 3 + (item.featured ? 15 : 0),
          createdAt: now,
          updatedAt: now,
        });
        return `INSERTED: ${item.name} (og=${Boolean(ogImageUrl)}, logo=${Boolean(logoUrl)})`;
      }
    })
  );

  for (const res of extractedNew) {
    console.log("  ", res.status === "fulfilled" ? res.value : res.reason);
  }

  console.log("\n2) Enriching existing seeded libraries with live OG/meta/logo images...");
  const requestedSlugs = new Set(REQUESTED_LIBRARIES.map((r) => r.slug));
  const existingDocs = await col
    .find({ slug: { $nin: Array.from(requestedSlugs) } })
    .toArray();

  const enrichResults = await Promise.allSettled(
    existingDocs.map(async (doc) => {
      try {
        const meta = await fetchAndExtractMetadata(doc.websiteUrl as string);
        const ogImageUrl = meta.ogImageUrl || (doc.ogImageUrl as string | null) || null;
        const twitterImageUrl =
          meta.twitterImageUrl || (doc.twitterImageUrl as string | null) || null;
        // Prefer reachable extracted logo if non-favicon, otherwise preserve crisp local SVG mark if external is missing
        const logoUrl =
          meta.logoUrl && !meta.logoUrl.endsWith("/favicon.ico")
            ? meta.logoUrl
            : (doc.logoUrl as string | null) || meta.logoUrl || null;

        await col.updateOne(
          { _id: doc._id },
          {
            $set: {
              ogImageUrl,
              twitterImageUrl,
              logoUrl,
              coverImageUrl: resolveCoverImage({
                ogImageUrl,
                twitterImageUrl,
                logoUrl,
              }),
              updatedAt: new Date(),
            },
          }
        );
        return `ENRICHED: ${doc.name} (og=${Boolean(ogImageUrl)}, logo=${logoUrl})`;
      } catch (err) {
        return `KEPT: ${doc.name} (${err instanceof Error ? err.message : "timeout"})`;
      }
    })
  );

  for (const res of enrichResults) {
    console.log("  ", res.status === "fulfilled" ? res.value : res.reason);
  }

  const total = await col.countDocuments({ status: "published" });
  console.log(`\nTotal published libraries in MongoDB: ${total}`);
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("Batch ingestion failed:", err);
    process.exit(1);
  });
