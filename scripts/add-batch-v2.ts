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

interface BatchEntry {
  url: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  categories: string[];
  frameworks: string[];
  styling: string[];
  pricing: PricingTier;
  license: string | null;
  features: string[];
}

const NEW_ENTRIES: BatchEntry[] = [
  // UI Libraries, Components, Icons & Motion
  {
    url: "https://neaticons.com",
    slug: "neaticons",
    name: "Neaticons",
    tagline: "Crisp, modern open-source SVG icon collection for web products.",
    description:
      "Clean, consistent SVG icons crafted for dashboards, apps, and editorial web interfaces with lightweight copy-paste and component support.",
    categories: ["icons"],
    frameworks: ["React", "Next.js", "Framework-agnostic"],
    styling: ["Tailwind CSS", "SVG / Canvas"],
    pricing: "free",
    license: "MIT",
    features: ["Consistent stroke grid", "Copy-ready SVG icons", "Lightweight bundle", "UI-focused glyph coverage"],
  },
  {
    url: "https://svgl.app",
    slug: "svgl",
    name: "svgl",
    tagline: "A beautiful library with SVG brand and technology logos.",
    description:
      "Open-source directory of crisp, verified SVG brand, framework, and developer tool logos with instant search and copy support.",
    categories: ["icons"],
    frameworks: ["React", "Next.js", "Framework-agnostic"],
    styling: ["SVG / Canvas", "Tailwind CSS"],
    pricing: "free",
    license: "MIT",
    features: ["Official tech & brand SVGs", "One-click SVG/JSX copy", "API & CLI friendly", "Dark/light logo variants"],
  },
  {
    url: "https://metalforge.xyz",
    slug: "metalforge",
    name: "Metalforge",
    tagline: "Shader-driven metallic, glass, and interactive React UI effects.",
    description:
      "Tactile UI components and real-time surface shaders built for distinctive product launches, hero moments, and creative web apps.",
    categories: ["ui-components", "animation", "3d-webgl"],
    frameworks: ["React", "Next.js"],
    styling: ["Tailwind CSS", "SVG / Canvas"],
    pricing: "freemium",
    license: null,
    features: ["Metallic & glass surface effects", "GPU-accelerated canvases", "React & Next.js ready", "Interactive hero components"],
  },
  {
    url: "https://smoothui.dev",
    slug: "smoothui",
    name: "SmoothUI",
    tagline: "Fluid animated UI components built with React, Motion, and Tailwind.",
    description:
      "Collection of sleek, motion-first UI components, cards, and interactive widgets engineered with Tailwind CSS and Motion.",
    categories: ["ui-components", "animation"],
    frameworks: ["React", "Next.js"],
    styling: ["Tailwind CSS"],
    pricing: "free",
    license: "MIT",
    features: ["Smooth spring interactions", "Copy-paste Tailwind components", "Built with Motion", "Responsive by default"],
  },
  {
    url: "https://thinkui.xyz",
    slug: "thinkui",
    name: "ThinkUI",
    tagline: "AI-ready UI blocks, design craft patterns, and visual primitives.",
    description:
      "Structured UI components and design intelligence patterns crafted to help developers and coding agents ship high-taste interfaces.",
    categories: ["ui-components", "design-systems"],
    frameworks: ["React", "Next.js"],
    styling: ["Tailwind CSS"],
    pricing: "freemium",
    license: null,
    features: ["High-taste UI primitives", "Agent-friendly structure", "Clean spacing & typography", "Production blocks"],
  },
  {
    url: "https://uizze.com",
    slug: "uizze",
    name: "Uizze",
    tagline: "Curated design tokens, aesthetic styles, and AI UI guidelines.",
    description:
      "Design taste and UI styling toolkit built to elevate AI-assisted frontend interfaces beyond generic templates.",
    categories: ["design-systems", "ui-components"],
    frameworks: ["React", "Next.js", "Framework-agnostic"],
    styling: ["Tailwind CSS", "CSS Variables"],
    pricing: "freemium",
    license: null,
    features: ["Curated aesthetic systems", "LLM-friendly design rules", "Modern layout presets", "Token consistency"],
  },
  {
    url: "https://outclass.design",
    slug: "outclass",
    name: "Outclass",
    tagline: "Craft-focused UI kits, design references, and polish workflows.",
    description:
      "Frontend craft resource helping builders and coding agents bridge visual taste, component polish, and modern layout execution.",
    categories: ["design-systems", "inspirations"],
    frameworks: ["React", "Next.js", "Framework-agnostic"],
    styling: ["Tailwind CSS"],
    pricing: "freemium",
    license: null,
    features: ["High-craft UI patterns", "Visual taste guidance", "Modern product layouts", "AI workflow ready"],
  },
  {
    url: "https://oxyn.space",
    slug: "oxyn",
    name: "Oxyn",
    tagline: "Minimal, expressive UI components and interactive web primitives.",
    description:
      "Modern React component library and creative UI playground focused on clean geometry, tactile motion, and fast integration.",
    categories: ["ui-components", "animation"],
    frameworks: ["React", "Next.js"],
    styling: ["Tailwind CSS"],
    pricing: "free",
    license: null,
    features: ["Minimal geometric UI", "Copy-paste React code", "Interactive micro-states", "Tailwind styled"],
  },
  {
    url: "https://rareui.com",
    slug: "rareui",
    name: "RareUI",
    tagline: "Animated React and Tailwind CSS components for standout interfaces.",
    description:
      "Curated copy-paste animated UI components, interactive cards, and landing page blocks built for React and Tailwind CSS.",
    categories: ["ui-components", "animation"],
    frameworks: ["React", "Next.js"],
    styling: ["Tailwind CSS"],
    pricing: "free",
    license: "MIT",
    features: ["Copy-paste animated UI", "React & Tailwind CSS", "Hero & interactive widgets", "Zero lock-in"],
  },
  {
    url: "https://uiverse.io",
    slug: "uiverse",
    name: "Uiverse",
    tagline: "Community library of open-source CSS and Tailwind UI elements.",
    description:
      "Massive open-source collection of community-built buttons, cards, loaders, inputs, and toggles in pure CSS and Tailwind CSS.",
    categories: ["ui-components", "css-styling"],
    frameworks: ["Vanilla JS", "React", "Framework-agnostic"],
    styling: ["Tailwind CSS", "CSS Modules"],
    pricing: "free",
    license: "MIT",
    features: ["Pure CSS & Tailwind snippets", "Thousands of UI elements", "Live preview gallery", "Instant code copy"],
  },
  {
    url: "https://horizonx.so",
    slug: "horizonx",
    name: "HorizonX",
    tagline: "Production-grade UI kits and design assets for modern products.",
    description:
      "UI component kits, structured page sections, and digital design assets built to speed up SaaS and product launches.",
    categories: ["ui-components", "design-systems"],
    frameworks: ["React", "Next.js"],
    styling: ["Tailwind CSS"],
    pricing: "freemium",
    license: null,
    features: ["Product UI kits", "Reusable page sections", "Clean token hierarchy", "SaaS-ready blocks"],
  },
  {
    url: "https://boardui.com",
    slug: "boardui",
    name: "BoardUI",
    tagline: "Modern UI components and board-style layouts for web apps.",
    description:
      "Clean, composable UI components and dashboard patterns crafted for collaborative apps, Kanban workflows, and SaaS interfaces.",
    categories: ["ui-components", "forms-inputs"],
    frameworks: ["React", "Next.js"],
    styling: ["Tailwind CSS"],
    pricing: "freemium",
    license: null,
    features: ["Dashboard & board primitives", "Tailwind CSS components", "Accessible interactions", "App-first patterns"],
  },
  {
    url: "https://transitions.dev",
    slug: "transitions-dev",
    name: "Transitions.dev",
    tagline: "Smooth UI transitions, micro-animations, and motion recipes.",
    description:
      "Practical collection of crisp UI transitions, enter/exit presets, and interactive motion recipes for React and modern web apps.",
    categories: ["animation", "ui-components"],
    frameworks: ["React", "Next.js"],
    styling: ["Tailwind CSS"],
    pricing: "free",
    license: null,
    features: ["Curated UI transitions", "Interactive previews", "Lightweight motion curves", "Copy-ready code"],
  },
  {
    url: "https://originkit.dev",
    slug: "originkit",
    name: "OriginKit",
    tagline: "Free animated components and interactive blocks for React.",
    description:
      "Open collection of animated React components, dialogs, and responsive UI sections built with clean Tailwind styling.",
    categories: ["ui-components", "animation"],
    frameworks: ["React", "Next.js"],
    styling: ["Tailwind CSS"],
    pricing: "free",
    license: "MIT",
    features: ["Free animated components", "Tailwind CSS + React", "Drop-in landing blocks", "Clean accessibility"],
  },

  // UI & Portfolio Inspiration Websites
  {
    url: "https://designbookmark.com/m",
    slug: "designbookmark",
    name: "DesignBookmark",
    tagline: "Curated index of UI inspiration, tools, and design resources.",
    description:
      "Organized bookmark directory covering standout websites, typography, color tools, and UI/UX inspiration for product designers.",
    categories: ["inspirations"],
    frameworks: ["Framework-agnostic"],
    styling: ["Tailwind CSS"],
    pricing: "free",
    license: null,
    features: ["Curated design bookmarks", "Category filtering", "Portfolio & studio links", "Daily resource updates"],
  },
  {
    url: "https://slidshift.com",
    slug: "slidshift",
    name: "Slidshift",
    tagline: "Interactive presentation, deck, and editorial UI inspiration.",
    description:
      "Visual showcase highlighting clean slide layouts, editorial grids, and narrative product storytelling patterns.",
    categories: ["inspirations"],
    frameworks: ["Framework-agnostic"],
    styling: ["SVG / Canvas"],
    pricing: "free",
    license: null,
    features: ["Editorial grid layouts", "Storytelling slides", "Visual pacing examples", "Design curation"],
  },
  {
    url: "https://shotreel.app",
    slug: "shotreel",
    name: "Shotreel",
    tagline: "Motion-focused UI shots and product interaction reels.",
    description:
      "Curated stream of interactive UI shots, micro-interactions, and motion case studies from product designers and studios.",
    categories: ["inspirations", "animation"],
    frameworks: ["Framework-agnostic"],
    styling: ["SVG / Canvas"],
    pricing: "free",
    license: null,
    features: ["UI motion reels", "Interaction breakdowns", "Product design shots", "Fast visual browsing"],
  },
  {
    url: "https://djectstudio.com",
    slug: "djectstudio",
    name: "Dject Studio",
    tagline: "Creative digital studio showcase and visual design inspiration.",
    description:
      "Studio portfolio and design exploration featuring bold typography, tactile web layouts, and digital brand systems.",
    categories: ["inspirations"],
    frameworks: ["Framework-agnostic"],
    styling: ["CSS Variables"],
    pricing: "free",
    license: null,
    features: ["Portfolio craft examples", "Editorial typography", "Brand web systems", "Interactive layouts"],
  },
  {
    url: "https://mobbin.com",
    slug: "mobbin",
    name: "Mobbin",
    tagline: "World's largest UI & UX design reference library of real apps.",
    description:
      "Searchable library of hundreds of thousands of iOS, Android, and web app screens, user flows, and UI patterns from top products.",
    categories: ["inspirations"],
    frameworks: ["Framework-agnostic"],
    styling: ["CSS Variables"],
    pricing: "freemium",
    license: null,
    features: ["Full app user flows", "iOS, Android & Web screens", "Pattern search by component", "Production UI benchmarks"],
  },
  {
    url: "https://refero.design",
    slug: "refero",
    name: "Refero",
    tagline: "Real-world web app UI screens, flows, and component references.",
    description:
      "Curated database of production web product screens, onboarding flows, settings pages, and UX patterns for product teams.",
    categories: ["inspirations"],
    frameworks: ["Framework-agnostic"],
    styling: ["CSS Variables"],
    pricing: "freemium",
    license: null,
    features: ["Web app screen library", "Tagged UX patterns", "Searchable page sections", "Desktop & mobile captures"],
  },
  {
    url: "https://movin.design",
    slug: "movin-design",
    name: "Movin.design",
    tagline: "Curated gallery of web motion design and kinetic UI inspiration.",
    description:
      "Collection of standout web animations, scroll choreography, and kinetic typography sites for frontend inspiration.",
    categories: ["inspirations", "animation"],
    frameworks: ["Framework-agnostic"],
    styling: ["SVG / Canvas"],
    pricing: "free",
    license: null,
    features: ["Web animation showcase", "Kinetic UI examples", "Scroll choreography", "Studio references"],
  },
  {
    url: "https://60fps.design",
    slug: "60fps-design",
    name: "60fps.design",
    tagline: "Endless gallery of buttery-smooth 60fps UI interactions.",
    description:
      "Carefully curated archive of high-framerate app transitions, gestures, and micro-interactions across web and mobile.",
    categories: ["inspirations", "animation"],
    frameworks: ["Framework-agnostic"],
    styling: ["SVG / Canvas"],
    pricing: "free",
    license: null,
    features: ["60fps motion clips", "Micro-interaction archive", "Gesture inspiration", "Smooth easing studies"],
  },
  {
    url: "https://memorabl.es",
    slug: "memorables",
    name: "Memorables",
    tagline: "Memorable web experiences, interactive portfolios, and craft.",
    description:
      "Showcase of unforgettable websites, interactive portfolios, and creative frontend craft from independent makers.",
    categories: ["inspirations"],
    frameworks: ["Framework-agnostic"],
    styling: ["CSS Variables"],
    pricing: "free",
    license: null,
    features: ["Interactive portfolios", "Creative web craft", "Independent makers", "Editorial curation"],
  },
  {
    url: "https://component.gallery",
    slug: "component-gallery",
    name: "The Component Gallery",
    tagline: "Reference index of UI components across public design systems.",
    description:
      "Comprehensive taxonomy comparing how leading design systems name, structure, and document buttons, modals, tabs, and inputs.",
    categories: ["inspirations", "design-systems"],
    frameworks: ["Framework-agnostic"],
    styling: ["CSS Variables"],
    pricing: "free",
    license: null,
    features: ["Cross-design-system matrix", "Standard component naming", "Accessibility docs links", "60+ real design systems"],
  },
  {
    url: "https://logosystem.co",
    slug: "logosystem",
    name: "Logo System",
    tagline: "Curated directory of iconic logos and visual identity systems.",
    description:
      "Minimal visual archive of timeless brand marks, geometric logotypes, and identity systems for brand and UI designers.",
    categories: ["inspirations", "icons"],
    frameworks: ["Framework-agnostic"],
    styling: ["SVG / Canvas"],
    pricing: "free",
    license: null,
    features: ["Brand mark curation", "Geometric identity grids", "Minimalist visual index", "Category browsing"],
  },
  {
    url: "https://godly.website",
    slug: "godly",
    name: "Godly",
    tagline: "Astronomically good web design & interactive site inspiration.",
    description:
      "Handpicked gallery of high-craft marketing websites, bold typography, WebGL experiences, and studio portfolios.",
    categories: ["inspirations"],
    frameworks: ["Framework-agnostic"],
    styling: ["SVG / Canvas"],
    pricing: "free",
    license: null,
    features: ["High-craft web gallery", "Live hover video previews", "Filter by style & tech", "Daily design picks"],
  },
  {
    url: "https://curated.design",
    slug: "curated-design",
    name: "Curated Design",
    tagline: "Unleash creativity with handpicked web design inspiration.",
    description:
      "Clean, categorized inspiration catalog of standout product websites, portfolios, typography, and digital studios.",
    categories: ["inspirations"],
    frameworks: ["Framework-agnostic"],
    styling: ["CSS Variables"],
    pricing: "free",
    license: null,
    features: ["Clean visual grid", "Tagged by niche & style", "Portfolio inspiration", "Product site showcase"],
  },
  {
    url: "https://onepagelove.com",
    slug: "one-page-love",
    name: "One Page Love",
    tagline: "Curated showcase of one-page websites, templates, and portfolios.",
    description:
      "Long-running inspiration archive dedicated to single-page websites, product launches, SaaS landings, and designer portfolios.",
    categories: ["inspirations"],
    frameworks: ["Framework-agnostic"],
    styling: ["CSS Variables"],
    pricing: "free",
    license: null,
    features: ["Single-page website index", "Portfolio & launch sites", "Categorized layouts", "Template discovery"],
  },
  {
    url: "https://siteinspire.com",
    slug: "siteinspire",
    name: "Siteinspire",
    tagline: "Classic showcase of the finest web and interactive design.",
    description:
      "Editorial archive of exemplary websites filterable by style, type, subject, and platform for designers and agencies.",
    categories: ["inspirations"],
    frameworks: ["Framework-agnostic"],
    styling: ["CSS Variables"],
    pricing: "free",
    license: null,
    features: ["Deep style & subject tags", "Studio & portfolio index", "Editorial curation", "Timeless web archive"],
  },
  {
    url: "https://brutalistwebsites.com",
    slug: "brutalist-websites",
    name: "Brutalist Websites",
    tagline: "Archive of raw, unpolished, and experimental brutalist web design.",
    description:
      "Iconic directory celebrating rugged, rule-breaking, high-contrast web layouts and experimental digital portfolios.",
    categories: ["inspirations"],
    frameworks: ["Framework-agnostic"],
    styling: ["CSS Variables"],
    pricing: "free",
    license: null,
    features: ["Experimental web layouts", "Raw typographic grit", "Portfolio & art sites", "Anti-template inspiration"],
  },
  {
    url: "https://dark.design",
    slug: "dark-design",
    name: "Dark Design",
    tagline: "The best handpicked dark-mode websites and interfaces.",
    description:
      "Dedicated inspiration gallery showcasing sleek dark-themed developer tools, SaaS products, and creative portfolios.",
    categories: ["inspirations"],
    frameworks: ["Framework-agnostic"],
    styling: ["CSS Variables"],
    pricing: "free",
    license: null,
    features: ["Dark-mode UI showcase", "Contrast & glow studies", "Developer & SaaS sites", "Clean dark grids"],
  },
  {
    url: "https://landing.love",
    slug: "landing-love",
    name: "Landing.love",
    tagline: "Curated showcase of animated landing pages with video previews.",
    description:
      "Inspiration gallery featuring scroll-captured video previews of creative landing pages and interactive product launches.",
    categories: ["inspirations", "animation"],
    frameworks: ["Framework-agnostic"],
    styling: ["SVG / Canvas"],
    pricing: "free",
    license: null,
    features: ["Full scroll video previews", "Landing page motion", "Product launch inspiration", "Fast category filters"],
  },
  {
    url: "https://land-book.com",
    slug: "land-book",
    name: "Land-book",
    tagline: "Website design inspiration gallery for landing pages and portfolios.",
    description:
      "Daily curated showcase of clean landing pages, SaaS marketing sites, stores, and personal portfolios.",
    categories: ["inspirations"],
    frameworks: ["Framework-agnostic"],
    styling: ["CSS Variables"],
    pricing: "free",
    license: null,
    features: ["Landing page gallery", "Portfolio & agency picks", "Color & style tags", "Clean bookmarking"],
  },
  {
    url: "https://pricingpatterns.com",
    slug: "pricing-patterns",
    name: "Pricing Patterns",
    tagline: "Curated collection of real SaaS pricing page designs and patterns.",
    description:
      "Focused UI pattern library comparing pricing tiers, toggle switches, feature tables, and conversion layouts from top SaaS apps.",
    categories: ["inspirations"],
    frameworks: ["Framework-agnostic"],
    styling: ["CSS Variables"],
    pricing: "free",
    license: null,
    features: ["SaaS pricing teardowns", "Tier card comparisons", "Toggle & FAQ patterns", "Conversion-focused UI"],
  },
  {
    url: "https://maxibestof.one/websites",
    slug: "maxibestof",
    name: "Maxibestof",
    tagline: "Curated website and font design feed updated daily.",
    description:
      "Clean, distraction-free gallery pairing standout editorial websites with crisp typographic selections.",
    categories: ["inspirations"],
    frameworks: ["Framework-agnostic"],
    styling: ["CSS Variables"],
    pricing: "free",
    license: null,
    features: ["Daily curated websites", "Typography pairings", "Clean visual stream", "Portfolio references"],
  },
  {
    url: "https://delights.design",
    slug: "delights-design",
    name: "Delights.design",
    tagline: "Showcase of thoughtful micro-interactions and UI craft.",
    description:
      "Curated collection spotlighting subtle animations, clever states, and delightful moments in modern digital products.",
    categories: ["inspirations", "animation"],
    frameworks: ["Framework-agnostic"],
    styling: ["SVG / Canvas"],
    pricing: "free",
    license: null,
    features: ["Thoughtful micro-interactions", "Playful UI details", "Motion references", "Product polish"],
  },
  {
    url: "https://supahero.io",
    slug: "supahero",
    name: "Supahero",
    tagline: "Curated gallery of top website hero sections and headlines.",
    description:
      "Focused design archive collecting high-converting above-the-fold hero sections, navbars, and visual hooks.",
    categories: ["inspirations"],
    frameworks: ["Framework-agnostic"],
    styling: ["CSS Variables"],
    pricing: "free",
    license: null,
    features: ["Hero section gallery", "Headline & CTA layouts", "Above-the-fold craft", "SaaS & AI examples"],
  },
  {
    url: "https://footer.design",
    slug: "footer-design",
    name: "Footer.design",
    tagline: "The only gallery dedicated entirely to website footer UI.",
    description:
      "Curated archive of creative, clean, and well-structured website footers across SaaS, studios, and portfolios.",
    categories: ["inspirations"],
    frameworks: ["Framework-agnostic"],
    styling: ["CSS Variables"],
    pricing: "free",
    license: null,
    features: ["Footer layout patterns", "Typography & grid inspiration", "Newsletter & link layouts", "Filter by style"],
  },
  {
    url: "https://cta.gallery",
    slug: "cta-gallery",
    name: "CTA.gallery",
    tagline: "Curated archive of high-craft call-to-action sections.",
    description:
      "Focused gallery showcasing bold, clear, and conversion-friendly CTA banners and closing sections from modern websites.",
    categories: ["inspirations"],
    frameworks: ["Framework-agnostic"],
    styling: ["CSS Variables"],
    pricing: "free",
    license: null,
    features: ["Call-to-action sections", "Button & contrast ideas", "Landing page closers", "Clean visual index"],
  },
  {
    url: "https://saaspo.com",
    slug: "saaspo",
    name: "Saaspo",
    tagline: "Curated SaaS website design inspiration organized by page type.",
    description:
      "Dedicated SaaS marketing inspiration gallery categorized by product type, pricing, changelog, features, and landing patterns.",
    categories: ["inspirations"],
    frameworks: ["Framework-agnostic"],
    styling: ["CSS Variables"],
    pricing: "free",
    license: null,
    features: ["SaaS marketing gallery", "Page-type categorization", "Developer tool sites", "Full-page previews"],
  },
  {
    url: "https://navbar.gallery",
    slug: "navbar-gallery",
    name: "Navbar Gallery",
    tagline: "Curated collection of website navigation bars and menus.",
    description:
      "Focused inspiration directory highlighting header navigation bars, dropdowns, floating pills, and mobile menus.",
    categories: ["inspirations"],
    frameworks: ["Framework-agnostic"],
    styling: ["CSS Variables"],
    pricing: "free",
    license: null,
    features: ["Header & navbar patterns", "Dropdown menu layouts", "Floating pill inspirations", "Responsive navbars"],
  },
  {
    url: "https://landings.dev",
    slug: "landings-dev",
    name: "Landings.dev",
    tagline: "Hundreds of developer-tool & SaaS landing page inspirations.",
    description:
      "Browse clean full-page captures of modern SaaS, AI, and developer-focused landing pages sorted by color and style.",
    categories: ["inspirations"],
    frameworks: ["Framework-agnostic"],
    styling: ["CSS Variables"],
    pricing: "free",
    license: null,
    features: ["Full-page screenshots", "Color & theme filters", "DevTools landing pages", "Clean grid layout"],
  },
  {
    url: "https://saaslandingpage.com",
    slug: "saaslandingpage",
    name: "SaaS Landing Page",
    tagline: "Showcase of the best landing pages built by top SaaS companies.",
    description:
      "Curated inspiration library featuring SaaS homepages, pricing sections, and feature breakdowns from leading tech startups.",
    categories: ["inspirations"],
    frameworks: ["Framework-agnostic"],
    styling: ["CSS Variables"],
    pricing: "free",
    license: null,
    features: ["Startup landing pages", "Section-level patterns", "SaaS copy & hierarchy", "Industry categories"],
  },
  {
    url: "https://minimal.gallery",
    slug: "minimal-gallery",
    name: "Minimal Gallery",
    tagline: "For the love of clean, minimal, functional websites.",
    description:
      "Long-standing showcase of restrained, minimal websites, portfolios, and typographic layouts celebrating whitespace and clarity.",
    categories: ["inspirations"],
    frameworks: ["Framework-agnostic"],
    styling: ["CSS Variables"],
    pricing: "free",
    license: null,
    features: ["Minimalist web showcase", "Whitespace & grid discipline", "Portfolio inspiration", "Clean typography"],
  },
  {
    url: "https://unsection.com",
    slug: "unsection",
    name: "Unsection",
    tagline: "Website section design inspiration organized by component block.",
    description:
      "Browse individual website sections—heroes, bento grids, testimonials, pricing, and FAQs—collected from top live websites.",
    categories: ["inspirations"],
    frameworks: ["Framework-agnostic"],
    styling: ["CSS Variables"],
    pricing: "free",
    license: null,
    features: ["Section-by-section archive", "Bento & feature grids", "Real live site blocks", "Fast tag filters"],
  },
  {
    url: "https://admiretheweb.com",
    slug: "admire-the-web",
    name: "Admire The Web",
    tagline: "Curated web design inspiration for portfolios and studios.",
    description:
      "Archive of standout agency websites, digital portfolios, and creative layouts organized by visual discipline.",
    categories: ["inspirations"],
    frameworks: ["Framework-agnostic"],
    styling: ["CSS Variables"],
    pricing: "free",
    license: null,
    features: ["Studio & agency sites", "Portfolio curation", "Editorial web grids", "Tag-based discovery"],
  },
  {
    url: "https://modulify.ai",
    slug: "modulify",
    name: "Modulify",
    tagline: "AI wireframe builder, templates, and component layout inspiration.",
    description:
      "Webflow-friendly design system, structured page templates, and AI wireframe layouts for shipping responsive sites faster.",
    categories: ["inspirations", "design-systems"],
    frameworks: ["Framework-agnostic"],
    styling: ["CSS Variables"],
    pricing: "freemium",
    license: null,
    features: ["Structured wireframe templates", "Responsive section library", "Clean layout hierarchy", "Fast site scaffolding"],
  },
  {
    url: "https://wedoflow.com",
    slug: "wedoflow",
    name: "Wedoflow",
    tagline: "High-craft website templates and visual layout inspiration.",
    description:
      "Curated showcase of crisp portfolio, agency, and startup website templates built with modern responsive design principles.",
    categories: ["inspirations"],
    frameworks: ["Framework-agnostic"],
    styling: ["CSS Variables"],
    pricing: "freemium",
    license: null,
    features: ["Startup & agency templates", "Clean responsive grids", "Portfolio layouts", "Modern aesthetic"],
  },
  {
    url: "https://landdding.com",
    slug: "landdding",
    name: "Landdding",
    tagline: "Curated landing page design gallery with clean previews.",
    description:
      "Handpicked collection of modern landing pages and portfolio websites with crisp full-page visual inspiration.",
    categories: ["inspirations"],
    frameworks: ["Framework-agnostic"],
    styling: ["CSS Variables"],
    pricing: "free",
    license: null,
    features: ["Landing page curation", "Modern SaaS & AI layouts", "Visual browsing", "Clean UI references"],
  },
  {
    url: "https://motionin.design",
    slug: "motionin-design",
    name: "MotionIn.design",
    tagline: "Motion design gallery showcasing web and UI animation craft.",
    description:
      "Curated visual directory spotlighting smooth UI transitions, interactive storytelling, and kinetic frontend inspiration.",
    categories: ["inspirations", "animation"],
    frameworks: ["Framework-agnostic"],
    styling: ["SVG / Canvas"],
    pricing: "free",
    license: null,
    features: ["Motion craft showcase", "UI transition videos", "Interactive storytelling", "Frontend inspiration"],
  },
  {
    url: "https://wonderlist.design",
    slug: "wonderlist-design",
    name: "Wonderlist",
    tagline: "Curated directory of standout design inspirations and tools.",
    description:
      "Carefully edited list of inspiring websites, studios, type foundries, and design resources across the web.",
    categories: ["inspirations"],
    frameworks: ["Framework-agnostic"],
    styling: ["CSS Variables"],
    pricing: "free",
    license: null,
    features: ["Handpicked web inspiration", "Studio & tool index", "Clean visual cards", "Minimal noise"],
  },
  {
    url: "https://theinternetdesigns.com",
    slug: "the-internet-designs",
    name: "The Internet Designs",
    tagline: "Curated archive of thoughtful digital and portfolio design.",
    description:
      "Clean gallery of distinctive websites, independent portfolios, and expressive typography found across the internet.",
    categories: ["inspirations"],
    frameworks: ["Framework-agnostic"],
    styling: ["CSS Variables"],
    pricing: "free",
    license: null,
    features: ["Portfolio showcase", "Expressive web typography", "Independent web craft", "Clean browsing"],
  },
  {
    url: "https://scrolltide.co",
    slug: "scrolltide",
    name: "Scrolltide",
    tagline: "Scroll-driven website inspiration and interactive web previews.",
    description:
      "Showcase of immersive scroll-animated websites, landing pages, and tactile product storytelling experiences.",
    categories: ["inspirations", "animation"],
    frameworks: ["Framework-agnostic"],
    styling: ["SVG / Canvas"],
    pricing: "free",
    license: null,
    features: ["Scroll animation showcase", "Interactive landing pages", "Motion storytelling", "Visual inspiration"],
  },
  {
    url: "https://designeer.xyz",
    slug: "designeer",
    name: "Designeer",
    tagline: "Design engineering inspiration, UI craft, and tool curation.",
    description:
      "Curated hub bridging design and frontend engineering with inspiring interfaces, components, and visual craft examples.",
    categories: ["inspirations", "ui-components"],
    frameworks: ["React", "Framework-agnostic"],
    styling: ["Tailwind CSS"],
    pricing: "free",
    license: null,
    features: ["Design engineering picks", "Interactive UI craft", "Component inspiration", "Builder resources"],
  },
  {
    url: "https://inspora.design",
    slug: "inspora",
    name: "Inspora",
    tagline: "Curated UI, landing page, and digital product inspiration.",
    description:
      "Visual inspiration platform for exploring modern web layouts, product interfaces, and aesthetic design directions.",
    categories: ["inspirations"],
    frameworks: ["Framework-agnostic"],
    styling: ["CSS Variables"],
    pricing: "free",
    license: null,
    features: ["Product UI inspiration", "Modern landing layouts", "Visual aesthetic tags", "Fast discovery"],
  },
];

function extractHost(rawUrl: string): string {
  try {
    return new URL(rawUrl).hostname.replace(/^www\./, "").toLowerCase();
  } catch {
    return rawUrl.toLowerCase();
  }
}

async function runWithConcurrency<T, R>(
  items: T[],
  limit: number,
  worker: (item: T) => Promise<R>
): Promise<R[]> {
  const results: R[] = [];
  let idx = 0;
  async function next() {
    while (idx < items.length) {
      const current = idx++;
      results[current] = await worker(items[current]);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, next));
  return results;
}

async function main() {
  const { getDb } = await import("../src/lib/db/mongodb");
  const { fetchAndExtractMetadata } = await import(
    "../src/lib/extractor/metadata"
  );
  const { normalizeUrl } = await import("../src/lib/extractor/url-safety");
  const { resolveCoverImage } = await import("../src/lib/types/library");

  const db = await getDb();
  const col = db.collection("libraries");

  const existingDocs = await col
    .find({}, { projection: { slug: 1, normalizedUrl: 1, websiteUrl: 1 } })
    .toArray();

  const existingSlugs = new Set(existingDocs.map((d) => String(d.slug)));
  const existingUrls = new Set(
    existingDocs.map((d) => String(d.normalizedUrl || d.websiteUrl).toLowerCase())
  );
  const existingHosts = new Set(
    existingDocs.map((d) => extractHost(String(d.normalizedUrl || d.websiteUrl)))
  );

  let insertedCount = 0;
  let skippedCount = 0;

  const logs = await runWithConcurrency(NEW_ENTRIES, 6, async (item) => {
    const normalized = normalizeUrl(item.url);
    const host = extractHost(normalized);

    if (
      existingSlugs.has(item.slug) ||
      existingUrls.has(normalized.toLowerCase()) ||
      existingHosts.has(host)
    ) {
      skippedCount++;
      return `SKIP (exists): ${item.name} (${normalized})`;
    }

    existingSlugs.add(item.slug);
    existingUrls.add(normalized.toLowerCase());
    existingHosts.add(host);

    let meta: Awaited<ReturnType<typeof fetchAndExtractMetadata>> | null = null;
    try {
      meta = await Promise.race([
        fetchAndExtractMetadata(normalized),
        new Promise<null>((_, reject) =>
          setTimeout(() => reject(new Error("timeout")), 8000)
        ),
      ]);
    } catch {
      meta = null;
    }

    const finalUrl = meta?.finalUrl || normalized;
    const ogImageUrl = meta?.ogImageUrl ?? null;
    const twitterImageUrl = meta?.twitterImageUrl ?? ogImageUrl ?? null;
    const logoUrl = meta?.logoUrl ?? null;
    const coverImageUrl = resolveCoverImage({
      ogImageUrl,
      twitterImageUrl,
      logoUrl,
    });

    const now = new Date();
    const views = 40;
    const bookmarksCount = 8;

    await col.insertOne({
      slug: item.slug,
      name: item.name,
      tagline: item.tagline,
      description:
        meta?.description && meta.description.length >= 25
          ? meta.description
          : item.description,
      websiteUrl: finalUrl,
      normalizedUrl: normalizeUrl(finalUrl),
      docsUrl: meta?.docsUrl ?? null,
      githubUrl: meta?.githubUrl ?? null,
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
      featured: false,
      status: "published",
      placementTier: "standard",
      views,
      bookmarksCount,
      popularityScore: views + bookmarksCount * 3,
      createdAt: now,
      updatedAt: now,
    });

    insertedCount++;
    return `INSERTED: ${item.name} [${item.categories.join(", ")}] (og=${Boolean(ogImageUrl)}, logo=${Boolean(logoUrl)})`;
  });

  for (const line of logs) {
    console.log(line);
  }

  const totalPublished = await col.countDocuments({ status: "published" });
  console.log(`\nInserted: ${insertedCount} | Skipped: ${skippedCount} | Total Published: ${totalPublished}`);
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("Batch V2 failed:", err);
    process.exit(1);
  });
