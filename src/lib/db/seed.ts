import fs from "node:fs";
import path from "node:path";
import { getCollection } from "./mongodb";
import { normalizeUrl } from "../extractor/url-safety";
import {
  resolveCoverImage,
  type LibraryStatus,
  type PlacementTier,
  type PricingTier,
} from "../types/library";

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

interface SeedLibrary {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  websiteUrl: string;
  docsUrl: string | null;
  githubUrl: string | null;
  categories: string[];
  frameworks: string[];
  styling: string[];
  pricing: PricingTier;
  license: string | null;
  features: string[];
  featured: boolean;
  views: number;
  bookmarksCount: number;
  daysAgo: number;
  monogram: string;
  accentShade: string;
  glyphType: "grid" | "ring" | "wave" | "spark" | "cube" | "bars" | "layers" | "hex";
}

const SEED_LIBRARIES: SeedLibrary[] = [
  {
    slug: "shadcn-ui",
    name: "shadcn/ui",
    tagline: "Copy-and-paste accessible components built with Radix & Tailwind.",
    description:
      "A collection of beautifully designed, accessible components that you own directly in your codebase. Built on top of Radix UI primitives and Tailwind CSS for full customization.",
    websiteUrl: "https://ui.shadcn.com",
    docsUrl: "https://ui.shadcn.com/docs",
    githubUrl: "https://github.com/shadcn-ui/ui",
    categories: ["ui-components", "design-systems"],
    frameworks: ["React", "Next.js"],
    styling: ["Tailwind CSS", "CSS Variables"],
    pricing: "free",
    license: "MIT",
    features: [
      "Full source ownership via CLI",
      "WAI-ARIA compliant Radix primitives",
      "Themeable CSS variable tokens",
      "First-class Next.js App Router support",
    ],
    featured: true,
    views: 1840,
    bookmarksCount: 412,
    daysAgo: 2,
    monogram: "SH",
    accentShade: "#2563EB",
    glyphType: "layers",
  },
  {
    slug: "radix-ui",
    name: "Radix Primitives",
    tagline: "Unstyled, accessible UI primitives for building high-quality design systems.",
    description:
      "Low-level UI component primitives with a strict focus on accessibility, keyboard navigation, and incremental adoption. Bring any CSS methodology without fighting preset styles.",
    websiteUrl: "https://www.radix-ui.com",
    docsUrl: "https://www.radix-ui.com/primitives/docs/overview/introduction",
    githubUrl: "https://github.com/radix-ui/primitives",
    categories: ["ui-components", "design-systems"],
    frameworks: ["React", "Next.js"],
    styling: ["Headless / Unstyled", "CSS Variables"],
    pricing: "free",
    license: "MIT",
    features: [
      "Zero styling opinions out of the box",
      "Complete keyboard & screen-reader behavior",
      "Controlled and uncontrolled state APIs",
      "Tree-shakeable per-primitive packages",
    ],
    featured: true,
    views: 1520,
    bookmarksCount: 338,
    daysAgo: 5,
    monogram: "RX",
    accentShade: "#1D4ED8",
    glyphType: "ring",
  },
  {
    slug: "motion",
    name: "Motion",
    tagline: "Production-grade animation engine for React and vanilla JavaScript.",
    description:
      "A modern animation library powering spring physics, layout transitions, scroll-linked effects, and hardware-accelerated gestures across React and JavaScript apps.",
    websiteUrl: "https://motion.dev",
    docsUrl: "https://motion.dev/docs",
    githubUrl: "https://github.com/motiondivision/motion",
    categories: ["animation"],
    frameworks: ["React", "Next.js", "Vanilla JS"],
    styling: ["CSS Variables", "Headless / Unstyled"],
    pricing: "freemium",
    license: "MIT",
    features: [
      "Real spring physics and keyframe timelines",
      "Shared layout & exit animations",
      "Hardware-accelerated 120fps transforms",
      "Tiny 2.3kb mini animate core",
    ],
    featured: true,
    views: 1690,
    bookmarksCount: 389,
    daysAgo: 4,
    monogram: "MO",
    accentShade: "#3B82F6",
    glyphType: "wave",
  },
  {
    slug: "lucide-icons",
    name: "Lucide",
    tagline: "Beautiful, consistent open-source icon toolkit with 1,500+ vector icons.",
    description:
      "Community-maintained fork of Feather Icons featuring over 1,500 crisp 24×24 stroke icons with official packages for React, Vue, Svelte, Solid, and vanilla SVG.",
    websiteUrl: "https://lucide.dev",
    docsUrl: "https://lucide.dev/guide/",
    githubUrl: "https://github.com/lucide-icons/lucide",
    categories: ["icons"],
    frameworks: ["React", "Vue", "Svelte", "Solid", "Angular", "Vanilla JS"],
    styling: ["SVG / Canvas", "Tailwind CSS"],
    pricing: "free",
    license: "ISC",
    features: [
      "1,500+ pixel-aligned 24px icons",
      "Full ES module tree-shaking",
      "Customizable stroke width and color",
      "Multi-framework first-party bindings",
    ],
    featured: true,
    views: 1410,
    bookmarksCount: 360,
    daysAgo: 6,
    monogram: "LU",
    accentShade: "#2563EB",
    glyphType: "spark",
  },
  {
    slug: "headless-ui",
    name: "Headless UI",
    tagline: "Completely unstyled, accessible UI components built for Tailwind CSS.",
    description:
      "Created by Tailwind Labs, Headless UI delivers robust dialog, menu, listbox, combobox, and popover primitives engineered to pair seamlessly with utility classes.",
    websiteUrl: "https://headlessui.com",
    docsUrl: "https://headlessui.com/react/menu",
    githubUrl: "https://github.com/tailwindlabs/headlessui",
    categories: ["ui-components"],
    frameworks: ["React", "Vue", "Next.js"],
    styling: ["Headless / Unstyled", "Tailwind CSS"],
    pricing: "free",
    license: "MIT",
    features: [
      "Designed specifically for Tailwind CSS",
      "Built-in transition & focus management",
      "Official React and Vue support",
      "Lightweight with zero visual overrides",
    ],
    featured: false,
    views: 980,
    bookmarksCount: 214,
    daysAgo: 12,
    monogram: "HU",
    accentShade: "#0284C7",
    glyphType: "grid",
  },
  {
    slug: "ark-ui",
    name: "Ark UI",
    tagline: "Headless component library powered by finite state machines.",
    description:
      "A universal, framework-agnostic headless UI library built on Zag.js state machines for React, Solid, Vue, and Svelte with deterministic behavior across frameworks.",
    websiteUrl: "https://ark-ui.com",
    docsUrl: "https://ark-ui.com/docs/overview/introduction",
    githubUrl: "https://github.com/chakra-ui/ark",
    categories: ["ui-components", "design-systems"],
    frameworks: ["React", "Vue", "Solid", "Svelte"],
    styling: ["Headless / Unstyled", "CSS Variables"],
    pricing: "free",
    license: "MIT",
    features: [
      "State-machine powered consistency",
      "45+ accessible multi-framework components",
      "Predictable data-part styling hooks",
      "SSR and hydration ready",
    ],
    featured: false,
    views: 740,
    bookmarksCount: 165,
    daysAgo: 9,
    monogram: "AK",
    accentShade: "#1E40AF",
    glyphType: "cube",
  },
  {
    slug: "mantine",
    name: "Mantine",
    tagline: "Full-featured React component and hook suite with 100+ widgets.",
    description:
      "A comprehensive React UI library offering 100+ customizable components, 60+ utility hooks, rich form management, date pickers, and native CSS Modules styling.",
    websiteUrl: "https://mantine.dev",
    docsUrl: "https://mantine.dev/getting-started/",
    githubUrl: "https://github.com/mantinedev/mantine",
    categories: ["ui-components", "forms-inputs"],
    frameworks: ["React", "Next.js"],
    styling: ["CSS Modules", "CSS Variables"],
    pricing: "free",
    license: "MIT",
    features: [
      "100+ production components and 60+ hooks",
      "Zero-runtime CSS Modules styling",
      "Built-in dark mode & theming engine",
      "First-class TypeScript types",
    ],
    featured: true,
    views: 1180,
    bookmarksCount: 245,
    daysAgo: 8,
    monogram: "MN",
    accentShade: "#2563EB",
    glyphType: "grid",
  },
  {
    slug: "chakra-ui",
    name: "Chakra UI",
    tagline: "Accessible, composable React component system with intuitive style props.",
    description:
      "Simple, modular, and accessible UI building blocks for React applications featuring semantic design tokens, responsive style props, and v3 Panda-powered performance.",
    websiteUrl: "https://www.chakra-ui.com",
    docsUrl: "https://www.chakra-ui.com/docs/get-started/installation",
    githubUrl: "https://github.com/chakra-ui/chakra-ui",
    categories: ["design-systems", "ui-components"],
    frameworks: ["React", "Next.js"],
    styling: ["CSS-in-JS", "CSS Variables"],
    pricing: "freemium",
    license: "MIT",
    features: [
      "Token-driven semantic theming",
      "Built-in accessibility across components",
      "Slot recipe customization API",
      "Chakra Pro templates available",
    ],
    featured: false,
    views: 1090,
    bookmarksCount: 198,
    daysAgo: 15,
    monogram: "CK",
    accentShade: "#0369A1",
    glyphType: "spark",
  },
  {
    slug: "base-ui",
    name: "Base UI",
    tagline: "Unstyled UI components for building accessible web interfaces by MUI.",
    description:
      "A library of unstyled React UI primitives from the creators of MUI, Radix, and Floating UI, built for total visual freedom and strict accessibility.",
    websiteUrl: "https://base-ui.com",
    docsUrl: "https://base-ui.com/react/overview/quick-start",
    githubUrl: "https://github.com/mui/base-ui",
    categories: ["ui-components", "design-systems"],
    frameworks: ["React", "Next.js"],
    styling: ["Headless / Unstyled", "Tailwind CSS", "CSS Modules"],
    pricing: "free",
    license: "MIT",
    features: [
      "Created by Radix, Floating UI & MUI authors",
      "Bring-your-own styling architecture",
      "Minimal bundle footprint",
      "Composable render-prop customization",
    ],
    featured: true,
    views: 1320,
    bookmarksCount: 294,
    daysAgo: 1,
    monogram: "BU",
    accentShade: "#1D4ED8",
    glyphType: "layers",
  },
  {
    slug: "magic-ui",
    name: "Magic UI",
    tagline: "Animated landing page blocks and micro-interaction primitives for React.",
    description:
      "Over 50 animated components and effects built with React, TypeScript, Tailwind CSS, and Motion for crafting memorable product showcases and marketing interfaces.",
    websiteUrl: "https://magicui.design",
    docsUrl: "https://magicui.design/docs",
    githubUrl: "https://github.com/magicuidesign/magicui",
    categories: ["animation", "ui-components"],
    frameworks: ["React", "Next.js"],
    styling: ["Tailwind CSS"],
    pricing: "freemium",
    license: "MIT",
    features: [
      "Bento grids, marquees, and globe effects",
      "Copy-paste CLI integration",
      "Built with Motion & Tailwind CSS",
      "Pro templates for SaaS launches",
    ],
    featured: false,
    views: 1210,
    bookmarksCount: 277,
    daysAgo: 3,
    monogram: "MG",
    accentShade: "#3B82F6",
    glyphType: "spark",
  },
  {
    slug: "gsap",
    name: "GSAP",
    tagline: "Industry-standard JavaScript animation engine for high-precision timelines.",
    description:
      "Ultra-fast animation framework trusted for complex scroll choreography, SVG morphing, timeline sequencing, and silky 60fps DOM/Canvas motion.",
    websiteUrl: "https://gsap.com",
    docsUrl: "https://gsap.com/docs/v3/",
    githubUrl: "https://github.com/greensock/GSAP",
    categories: ["animation"],
    frameworks: ["Vanilla JS", "React", "Vue", "Svelte", "Framework-agnostic"],
    styling: ["SVG / Canvas", "CSS Variables"],
    pricing: "free",
    license: "Standard No-Charge",
    features: [
      "ScrollTrigger & timeline choreography",
      "Animate DOM, SVG, Canvas, or Three.js",
      "Zero dependency core",
      "Sub-pixel precision easing curves",
    ],
    featured: false,
    views: 1340,
    bookmarksCount: 301,
    daysAgo: 11,
    monogram: "GS",
    accentShade: "#1E3A8A",
    glyphType: "wave",
  },
  {
    slug: "phosphor-icons",
    name: "Phosphor Icons",
    tagline: "Flexible icon family with 6 weights for interfaces, diagrams, and apps.",
    description:
      "A clean, adaptable icon family offering over 1,200 icons across six distinct weights—Thin, Light, Regular, Bold, Fill, and Duotone—for modern web and mobile UI.",
    websiteUrl: "https://phosphoricons.com",
    docsUrl: "https://github.com/phosphor-icons/homepage",
    githubUrl: "https://github.com/phosphor-icons/core",
    categories: ["icons"],
    frameworks: ["React", "Vue", "Svelte", "Web Components", "Vanilla JS"],
    styling: ["SVG / Canvas"],
    pricing: "free",
    license: "MIT",
    features: [
      "6 consistent visual weights per icon",
      "Duotone support out of the box",
      "Figma plugin and web packages",
      "Crisp geometric grid construction",
    ],
    featured: false,
    views: 890,
    bookmarksCount: 229,
    daysAgo: 7,
    monogram: "PH",
    accentShade: "#2563EB",
    glyphType: "hex",
  },
  {
    slug: "tabler-icons",
    name: "Tabler Icons",
    tagline: "Over 5,500 pixel-perfect open-source SVG icons for web applications.",
    description:
      "One of the largest free MIT-licensed icon collections for dashboards, developer tools, and editorial sites, with uniform 2px stroke geometry and filled variants.",
    websiteUrl: "https://tabler.io/icons",
    docsUrl: "https://tabler.io/docs/icons",
    githubUrl: "https://github.com/tabler/tabler-icons",
    categories: ["icons"],
    frameworks: ["React", "Vue", "Svelte", "Angular", "Vanilla JS"],
    styling: ["SVG / Canvas", "Tailwind CSS"],
    pricing: "free",
    license: "MIT",
    features: [
      "5,500+ icons in outline and filled styles",
      "Lightweight standalone SVG sprites",
      "React, Vue, and Svelte components",
      "Active weekly icon additions",
    ],
    featured: false,
    views: 760,
    bookmarksCount: 174,
    daysAgo: 14,
    monogram: "TB",
    accentShade: "#0284C7",
    glyphType: "grid",
  },
  {
    slug: "tailwind-css",
    name: "Tailwind CSS",
    tagline: "Utility-first CSS framework for rapidly building custom user interfaces.",
    description:
      "A high-performance utility-first CSS engine that compiles only the styles you use, featuring CSS-first configuration, container queries, and modern P3 color tokens.",
    websiteUrl: "https://tailwindcss.com",
    docsUrl: "https://tailwindcss.com/docs",
    githubUrl: "https://github.com/tailwindlabs/tailwindcss",
    categories: ["css-styling", "design-systems"],
    frameworks: ["Framework-agnostic", "React", "Next.js", "Vue", "Svelte"],
    styling: ["Tailwind CSS", "CSS Variables"],
    pricing: "free",
    license: "MIT",
    features: [
      "Oxide-powered instant CSS compilation",
      "CSS-first @theme design tokens",
      "Zero unused CSS in production",
      "Responsive & dark-mode variants",
    ],
    featured: false,
    views: 1950,
    bookmarksCount: 445,
    daysAgo: 18,
    monogram: "TW",
    accentShade: "#0EA5E9",
    glyphType: "wave",
  },
  {
    slug: "daisyui",
    name: "daisyUI",
    tagline: "Semantic Tailwind CSS component classes without JavaScript overhead.",
    description:
      "Adds clean semantic class names like btn, card, and modal to Tailwind CSS, offering 30+ built-in themes and pure CSS components compatible with any frontend framework.",
    websiteUrl: "https://daisyui.com",
    docsUrl: "https://daisyui.com/docs/install/",
    githubUrl: "https://github.com/saadeghi/daisyui",
    categories: ["css-styling", "ui-components"],
    frameworks: ["Framework-agnostic", "React", "Vue", "Svelte", "Vanilla JS"],
    styling: ["Tailwind CSS", "CSS Variables"],
    pricing: "free",
    license: "MIT",
    features: [
      "Pure CSS classes, zero JS runtime",
      "30+ built-in switchable themes",
      "Works in HTML, React, Vue, and Svelte",
      "Reduces Tailwind class verbosity",
    ],
    featured: false,
    views: 920,
    bookmarksCount: 188,
    daysAgo: 10,
    monogram: "DU",
    accentShade: "#2563EB",
    glyphType: "ring",
  },
  {
    slug: "panda-css",
    name: "Panda CSS",
    tagline: "Type-safe, build-time CSS-in-JS with design tokens and recipes.",
    description:
      "Generates static atomic CSS at build time with a familiar CSS-in-JS developer experience, bringing zero-runtime overhead, multi-theme tokens, and slot recipes.",
    websiteUrl: "https://panda-css.com",
    docsUrl: "https://panda-css.com/docs/overview/getting-started",
    githubUrl: "https://github.com/chakra-ui/panda",
    categories: ["css-styling", "design-systems"],
    frameworks: ["React", "Next.js", "Solid", "Vue", "Svelte"],
    styling: ["Zero-Runtime CSS", "CSS Variables"],
    pricing: "free",
    license: "MIT",
    features: [
      "Static extraction with zero runtime",
      "TypeScript-checked style properties",
      "Component recipes & design patterns",
      "Works with React Server Components",
    ],
    featured: false,
    views: 640,
    bookmarksCount: 132,
    daysAgo: 16,
    monogram: "PA",
    accentShade: "#1D4ED8",
    glyphType: "cube",
  },
  {
    slug: "recharts",
    name: "Recharts",
    tagline: "Composable React charting library built on top of SVG and D3.",
    description:
      "A declarative charting toolkit for React that lets you compose responsive bar, line, area, radar, and scatter charts using readable JSX components.",
    websiteUrl: "https://recharts.org",
    docsUrl: "https://recharts.org/en-US/guide",
    githubUrl: "https://github.com/recharts/recharts",
    categories: ["data-viz"],
    frameworks: ["React", "Next.js"],
    styling: ["SVG / Canvas", "CSS Variables"],
    pricing: "free",
    license: "MIT",
    features: [
      "Declarative React chart components",
      "Responsive container primitives",
      "Custom tooltips and SVG layers",
      "Reliable D3 scale foundations",
    ],
    featured: false,
    views: 970,
    bookmarksCount: 205,
    daysAgo: 13,
    monogram: "RC",
    accentShade: "#0284C7",
    glyphType: "bars",
  },
  {
    slug: "tremor",
    name: "Tremor",
    tagline: "React blocks and chart primitives tailored for analytics dashboards.",
    description:
      "Modular KPI cards, area charts, trackers, and data tables designed with Tailwind CSS and Radix UI to ship crisp executive dashboards rapidly.",
    websiteUrl: "https://tremor.so",
    docsUrl: "https://tremor.so/docs/getting-started/installation",
    githubUrl: "https://github.com/tremorlabs/tremor",
    categories: ["data-viz", "ui-components"],
    frameworks: ["React", "Next.js"],
    styling: ["Tailwind CSS", "SVG / Canvas"],
    pricing: "freemium",
    license: "Apache-2.0",
    features: [
      "35+ dashboard blocks & charts",
      "Copy-and-paste Tailwind primitives",
      "Accessible chart tooltips",
      "Built for SaaS analytics products",
    ],
    featured: false,
    views: 830,
    bookmarksCount: 184,
    daysAgo: 4,
    monogram: "TR",
    accentShade: "#2563EB",
    glyphType: "bars",
  },
  {
    slug: "tanstack-table",
    name: "TanStack Table",
    tagline: "Headless UI for building powerful data grids and tables in any framework.",
    description:
      "A framework-agnostic, headless table engine handling sorting, filtering, pagination, row selection, grouping, and virtualization while leaving 100% of markup to you.",
    websiteUrl: "https://tanstack.com/table",
    docsUrl: "https://tanstack.com/table/latest/docs/introduction",
    githubUrl: "https://github.com/TanStack/table",
    categories: ["forms-inputs", "data-viz"],
    frameworks: ["React", "Vue", "Svelte", "Solid", "Angular", "Vanilla JS"],
    styling: ["Headless / Unstyled", "Tailwind CSS"],
    pricing: "free",
    license: "MIT",
    features: [
      "Complete control over DOM & styling",
      "Server-side and client-side sorting/filtering",
      "Column pinning, resizing & virtualization",
      "End-to-end TypeScript inference",
    ],
    featured: false,
    views: 1120,
    bookmarksCount: 263,
    daysAgo: 9,
    monogram: "TS",
    accentShade: "#1E40AF",
    glyphType: "grid",
  },
  {
    slug: "react-hook-form",
    name: "React Hook Form",
    tagline: "Performant, flexible, and extensible forms with easy validation.",
    description:
      "Minimizes re-renders and isolates component updates using uncontrolled inputs and TypeScript-first schema resolvers like Zod and Valibot.",
    websiteUrl: "https://react-hook-form.com",
    docsUrl: "https://react-hook-form.com/get-started",
    githubUrl: "https://github.com/react-hook-form/react-hook-form",
    categories: ["forms-inputs"],
    frameworks: ["React", "Next.js"],
    styling: ["Headless / Unstyled"],
    pricing: "free",
    license: "MIT",
    features: [
      "Zero dependencies & tiny bundle size",
      "First-class Zod & Yup schema resolvers",
      "Minimal re-renders on keystroke",
      "Works with any UI component library",
    ],
    featured: false,
    views: 1050,
    bookmarksCount: 218,
    daysAgo: 17,
    monogram: "RF",
    accentShade: "#2563EB",
    glyphType: "hex",
  },
  {
    slug: "three-js",
    name: "Three.js",
    tagline: "Cross-browser JavaScript 3D library powered by WebGL and WebGPU.",
    description:
      "The foundational JavaScript 3D engine for interactive globes, spatial canvases, shader art, product configurators, and immersive WebGL/WebGPU experiences.",
    websiteUrl: "https://threejs.org",
    docsUrl: "https://threejs.org/docs/",
    githubUrl: "https://github.com/mrdoob/three.js",
    categories: ["3d-webgl", "animation"],
    frameworks: ["Vanilla JS", "React", "Vue", "Svelte", "Framework-agnostic"],
    styling: ["SVG / Canvas"],
    pricing: "free",
    license: "MIT",
    features: [
      "WebGL 2 & modern WebGPU renderers",
      "PBR materials, lighting, and post-processing",
      "Massive ecosystem including React Three Fiber",
      "GLTF/GLB asset pipeline support",
    ],
    featured: false,
    views: 1260,
    bookmarksCount: 279,
    daysAgo: 19,
    monogram: "3J",
    accentShade: "#1D4ED8",
    glyphType: "cube",
  },
  {
    slug: "react-three-fiber",
    name: "React Three Fiber",
    tagline: "Declarative React renderer for Three.js 3D scenes and spatial UI.",
    description:
      "Build interactive Three.js scenes using reusable, reactive React components with full access to hooks, suspense, state, and the Drei helper collection.",
    websiteUrl: "https://r3f.docs.pmnd.rs",
    docsUrl: "https://r3f.docs.pmnd.rs/getting-started/introduction",
    githubUrl: "https://github.com/pmndrs/react-three-fiber",
    categories: ["3d-webgl"],
    frameworks: ["React", "Next.js"],
    styling: ["SVG / Canvas"],
    pricing: "free",
    license: "MIT",
    features: [
      "Zero overhead over native Three.js",
      "Component-based 3D scene graph",
      "Pointer events & raycasting built in",
      "Pairs with Drei & Spring animations",
    ],
    featured: false,
    views: 870,
    bookmarksCount: 191,
    daysAgo: 6,
    monogram: "R3",
    accentShade: "#3B82F6",
    glyphType: "cube",
  },
  {
    slug: "ariakit",
    name: "Ariakit",
    tagline: "Toolkit for building accessible web apps, design systems, and React UI.",
    description:
      "Open-source library providing unstyled, composable React primitives for comboboxes, menus, dialogs, and tabs with rock-solid ARIA compliance.",
    websiteUrl: "https://ariakit.org",
    docsUrl: "https://ariakit.org/guide/getting-started",
    githubUrl: "https://github.com/ariakit/ariakit",
    categories: ["ui-components", "design-systems"],
    frameworks: ["React", "Next.js"],
    styling: ["Headless / Unstyled", "Tailwind CSS", "CSS Modules"],
    pricing: "freemium",
    license: "MIT",
    features: [
      "Deep WAI-ARIA pattern coverage",
      "Store-based state sharing",
      "Lightweight & tree-shakeable",
      "Paid Ariakit Plus examples available",
    ],
    featured: false,
    views: 680,
    bookmarksCount: 149,
    daysAgo: 3,
    monogram: "AR",
    accentShade: "#0369A1",
    glyphType: "layers",
  },
  {
    slug: "tailwind-ui",
    name: "Tailwind Plus",
    tagline: "Official commercial UI kit of 500+ crafted Tailwind CSS components.",
    description:
      "Professionally designed application UI, marketing sections, and ecommerce templates crafted by the creators of Tailwind CSS for React, Vue, and HTML.",
    websiteUrl: "https://tailwindcss.com/plus",
    docsUrl: "https://tailwindcss.com/plus/ui-blocks/documentation",
    githubUrl: null,
    categories: ["ui-components", "design-systems"],
    frameworks: ["React", "Vue", "Next.js", "Framework-agnostic"],
    styling: ["Tailwind CSS"],
    pricing: "paid",
    license: "Commercial",
    features: [
      "500+ responsive UI blocks and templates",
      "Designed by Tailwind Labs",
      "React, Vue, and plain HTML snippets",
      "Lifetime updates with team licensing",
    ],
    featured: false,
    views: 890,
    bookmarksCount: 171,
    daysAgo: 8,
    monogram: "T+",
    accentShade: "#1D4ED8",
    glyphType: "grid",
  },
];

function createBrandSvg(lib: SeedLibrary): string {
  const c = lib.accentShade;
  let glyph = "";
  switch (lib.glyphType) {
    case "layers":
      glyph = `<rect x="18" y="18" width="28" height="28" rx="6" fill="${c}" fill-opacity="0.16" stroke="${c}" stroke-width="2.5"/>
               <rect x="28" y="28" width="28" height="28" rx="6" fill="${c}"/>`;
      break;
    case "ring":
      glyph = `<circle cx="36" cy="36" r="18" fill="none" stroke="${c}" stroke-width="4" stroke-dasharray="6 4"/>
               <rect x="30" y="30" width="12" height="12" rx="3" fill="${c}"/>`;
      break;
    case "wave":
      glyph = `<path d="M16 40 C24 22, 32 22, 36 36 C40 50, 48 50, 56 32" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/>
               <circle cx="56" cy="32" r="4" fill="${c}"/>`;
      break;
    case "spark":
      glyph = `<path d="M36 14 L41 31 L58 36 L41 41 L36 58 L31 41 L14 36 L31 31 Z" fill="${c}" fill-opacity="0.9"/>`;
      break;
    case "cube":
      glyph = `<polygon points="36,15 55,26 55,47 36,58 17,47 17,26" fill="${c}" fill-opacity="0.14" stroke="${c}" stroke-width="2.5"/>
               <polyline points="17,26 36,37 55,26" fill="none" stroke="${c}" stroke-width="2.5"/>
               <line x1="36" y1="37" x2="36" y2="58" stroke="${c}" stroke-width="2.5"/>`;
      break;
    case "bars":
      glyph = `<rect x="17" y="38" width="9" height="18" rx="3" fill="${c}" fill-opacity="0.35"/>
               <rect x="31" y="28" width="9" height="28" rx="3" fill="${c}" fill-opacity="0.65"/>
               <rect x="45" y="18" width="9" height="38" rx="3" fill="${c}"/>`;
      break;
    case "hex":
      glyph = `<polygon points="36,16 53,26 53,46 36,56 19,46 19,26" fill="none" stroke="${c}" stroke-width="3"/>
               <rect x="30" y="30" width="12" height="12" rx="2" fill="${c}"/>`;
      break;
    default:
      glyph = `<rect x="18" y="18" width="14" height="14" rx="3" fill="${c}"/>
               <rect x="40" y="18" width="14" height="14" rx="3" fill="${c}" fill-opacity="0.35"/>
               <rect x="18" y="40" width="14" height="14" rx="3" fill="${c}" fill-opacity="0.35"/>
               <rect x="40" y="40" width="14" height="14" rx="3" fill="${c}"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="72" height="72" viewBox="0 0 72 72" fill="none">
  <rect width="72" height="72" rx="16" fill="#F4F8FF"/>
  <rect x="1" y="1" width="70" height="70" rx="15" stroke="#DCE7FA" stroke-width="2"/>
  ${glyph}
</svg>`;
}

async function seed() {
  const logosDir = path.resolve(process.cwd(), "public", "logos");
  fs.mkdirSync(logosDir, { recursive: true });

  const col = await getCollection("libraries");
  const now = Date.now();

  let inserted = 0;
  let updated = 0;

  for (const item of SEED_LIBRARIES) {
    const svgPath = path.join(logosDir, `${item.slug}.svg`);
    fs.writeFileSync(svgPath, createBrandSvg(item), "utf8");

    const logoUrl = `/logos/${item.slug}.svg`;
    const normalized = normalizeUrl(item.websiteUrl);
    const createdAt = new Date(now - item.daysAgo * 86_400_000);
    const popularityScore = item.views + item.bookmarksCount * 3;

    const existing = await col.findOne({ slug: item.slug });
    if (!existing) {
      await col.insertOne({
        slug: item.slug,
        name: item.name,
        tagline: item.tagline,
        description: item.description,
        websiteUrl: item.websiteUrl,
        normalizedUrl: normalized,
        docsUrl: item.docsUrl,
        githubUrl: item.githubUrl,
        ogImageUrl: null,
        twitterImageUrl: null,
        logoUrl,
        coverImageUrl: resolveCoverImage({ logoUrl }),
        categories: item.categories,
        frameworks: item.frameworks,
        styling: item.styling,
        pricing: item.pricing,
        license: item.license,
        features: item.features,
        featured: item.featured,
        status: "published" as LibraryStatus,
        placementTier: (item.featured ? "featured" : "standard") as PlacementTier,
        views: item.views,
        bookmarksCount: item.bookmarksCount,
        popularityScore,
        createdAt,
        updatedAt: createdAt,
      });
      inserted++;
    } else {
      await col.updateOne(
        { _id: existing._id },
        {
          $set: {
            logoUrl,
            coverImageUrl: resolveCoverImage({
              ogImageUrl: existing.ogImageUrl,
              twitterImageUrl: existing.twitterImageUrl,
              logoUrl,
            }),
          },
        }
      );
      updated++;
    }
  }

  console.log(
    `Seed complete: ${inserted} inserted, ${updated} verified/updated (${SEED_LIBRARIES.length} total libraries).`
  );
}

seed()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("Seed failed:", err);
    process.exit(1);
  });
