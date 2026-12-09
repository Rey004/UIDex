import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { comparePublishedLibraries } from "@/lib/services/comparison.service";
import {
  getCatalogSummaryResource,
  getLibraryUsageGuidance,
  getPublishedLibraryByIdentifier,
  searchPublishedLibraries,
} from "@/lib/services/library.service";
import {
  buildSkillMarkdownFile,
  getPublishedSkillBySlug,
  queryPublishedSkills,
} from "@/lib/services/skill.service";
import { CATEGORIES } from "@/lib/types/library";
import { SKILL_CATEGORIES } from "@/lib/types/skill";

function jsonContent(data: unknown) {
  return {
    content: [
      {
        type: "text" as const,
        text: JSON.stringify(data, null, 2),
      },
    ],
  };
}

export function createUidexMcpServer(): McpServer {
  const server = new McpServer({
    name: "uidex",
    version: "2.0.0",
  });

  // 1. search_libraries
  server.registerTool(
    "search_libraries",
    {
      title: "Search UI Libraries",
      description:
        "Search published UI libraries in UIDEX by natural-language query, framework, styling system, category, or pricing.",
      inputSchema: {
        query: z
          .string()
          .max(160)
          .optional()
          .describe("Natural-language search query (e.g. 'accessible react modal', 'tailwind charts')"),
        framework: z
          .string()
          .max(40)
          .optional()
          .describe("Framework filter (e.g. 'React', 'Next.js', 'Vue', 'Svelte')"),
        styling: z
          .string()
          .max(40)
          .optional()
          .describe("Styling approach filter (e.g. 'Tailwind CSS', 'Headless / Unstyled')"),
        category: z
          .string()
          .max(40)
          .optional()
          .describe("Category slug (e.g. 'ui-components', 'design-systems', 'animation', 'icons')"),
        pricing: z
          .enum(["free", "freemium", "paid"])
          .optional()
          .describe("Pricing tier filter"),
        limit: z
          .number()
          .int()
          .min(1)
          .max(25)
          .optional()
          .describe("Maximum number of libraries to return (default 10, max 25)"),
      },
    },
    async ({ query, framework, styling, category, pricing, limit }) => {
      const result = await searchPublishedLibraries({
        q: query,
        framework,
        styling,
        category,
        pricing,
        sort: query ? "recent" : "popular",
        page: 1,
        limit: limit ?? 10,
      });

      return jsonContent({
        totalMatches: result.total,
        returned: result.items.length,
        libraries: result.items.map((lib) => ({
          slug: lib.slug,
          name: lib.name,
          description: lib.tagline || lib.description,
          frameworks: lib.frameworks,
          styling: lib.styling,
          categories: lib.categories,
          pricing: lib.pricing,
          websiteUrl: lib.websiteUrl,
          documentationUrl: lib.documentationUrl,
          githubUrl: lib.githubUrl,
          sponsored: lib.placementTier === "sponsored",
        })),
      });
    }
  );

  // 2. get_library_details
  server.registerTool(
    "get_library_details",
    {
      title: "Get Library Details",
      description:
        "Retrieve complete published metadata, features, stack details, and official URLs for a single UI library.",
      inputSchema: {
        slug: z
          .string()
          .min(1)
          .max(80)
          .describe("Library slug or unique identifier (e.g. 'shadcn-ui', 'radix-primitives', 'motion')"),
      },
    },
    async ({ slug }) => {
      const lib = await getPublishedLibraryByIdentifier(slug);
      if (!lib) {
        return {
          isError: true,
          content: [
            {
              type: "text" as const,
              text: `No published library found matching "${slug}". Call search_libraries to discover valid slugs.`,
            },
          ],
        };
      }

      return jsonContent({
        id: lib.id,
        slug: lib.slug,
        name: lib.name,
        tagline: lib.tagline,
        description: lib.description,
        websiteUrl: lib.websiteUrl,
        documentationUrl: lib.documentationUrl,
        githubUrl: lib.githubUrl,
        categories: lib.categories,
        frameworks: lib.frameworks,
        styling: lib.styling,
        pricing: lib.pricing,
        license: lib.license,
        features: lib.features,
        tags: lib.tags,
        verified: lib.verified,
        sponsored: lib.placementTier === "sponsored",
        updatedAt: lib.updatedAt,
      });
    }
  );

  // 3. compare_libraries
  server.registerTool(
    "compare_libraries",
    {
      title: "Compare UI Libraries",
      description:
        "Compare 2 to 5 published UI libraries side-by-side across framework support, styling, pricing, features, docs, and GitHub availability.",
      inputSchema: {
        slugs: z
          .array(z.string().min(1).max(80))
          .min(1)
          .max(5)
          .describe("Array of library slugs or identifiers to compare (2–5 recommended)"),
      },
    },
    async ({ slugs }) => {
      const comparison = await comparePublishedLibraries(slugs);
      if (comparison.count === 0) {
        return {
          isError: true,
          content: [
            {
              type: "text" as const,
              text: `No published libraries matched: ${slugs.join(", ")}.`,
            },
          ],
        };
      }
      return jsonContent(comparison);
    }
  );

  // 4. search_design_skills
  server.registerTool(
    "search_design_skills",
    {
      title: "Search Design Skills",
      description:
        "Search published UIDEX Design Skills (reusable SKILL.md UI/UX design instructions for AI coding agents).",
      inputSchema: {
        query: z
          .string()
          .max(160)
          .optional()
          .describe("Search query (e.g. 'dashboard hierarchy', 'accessible forms', 'typography')"),
        category: z
          .string()
          .max(40)
          .optional()
          .describe("Skill category slug (e.g. 'dashboard-design', 'accessibility', 'typography')"),
        tags: z
          .array(z.string().max(40))
          .max(8)
          .optional()
          .describe("Optional tag filters"),
        limit: z
          .number()
          .int()
          .min(1)
          .max(25)
          .optional()
          .describe("Max skills to return (default 10)"),
      },
    },
    async ({ query, category, tags, limit }) => {
      const res = await queryPublishedSkills({
        q: query,
        category,
        tags,
        limit: limit ?? 10,
      });

      return jsonContent({
        totalMatches: res.total,
        skills: res.items.map((skill) => ({
          id: skill.id,
          slug: skill.slug,
          name: skill.name,
          description: skill.description,
          whenToUse: skill.whenToUse,
          category: skill.category,
          tags: skill.tags,
          compatibility: skill.compatibility,
          version: skill.version,
          license: skill.license,
        })),
      });
    }
  );

  // 5. get_design_skill
  server.registerTool(
    "get_design_skill",
    {
      title: "Get Design Skill",
      description:
        "Retrieve complete published SKILL.md instructions, references, and metadata for a UIDEX Design Skill.",
      inputSchema: {
        slug: z
          .string()
          .min(1)
          .max(80)
          .describe("Skill slug or identifier (e.g. 'dashboard-design', 'accessibility')"),
      },
    },
    async ({ slug }) => {
      const skill = await getPublishedSkillBySlug(slug);
      if (!skill) {
        return {
          isError: true,
          content: [
            {
              type: "text" as const,
              text: `No published Design Skill found for "${slug}". Call search_design_skills to list available skills.`,
            },
          ],
        };
      }

      return jsonContent({
        id: skill.id,
        slug: skill.slug,
        name: skill.name,
        description: skill.description,
        whenToUse: skill.whenToUse,
        category: skill.category,
        tags: skill.tags,
        author: skill.author,
        version: skill.version,
        compatibility: skill.compatibility,
        license: skill.license,
        sourceUrl: skill.sourceUrl,
        skillMarkdown: buildSkillMarkdownFile(skill),
        references: skill.references,
        updatedAt: skill.updatedAt,
      });
    }
  );

  // 6. get_library_usage
  server.registerTool(
    "get_library_usage",
    {
      title: "Get Library Usage Guidance",
      description:
        "Retrieve verified installation guidance, official documentation URLs, and usage notes for a published UI library without fabricating undocumented APIs.",
      inputSchema: {
        slug: z
          .string()
          .min(1)
          .max(80)
          .describe("Library slug or unique identifier"),
        topic: z
          .string()
          .max(100)
          .optional()
          .describe("Optional component or integration topic (e.g. 'Dialog', 'DataTable', 'Next.js setup')"),
      },
    },
    async ({ slug, topic }) => {
      const guidance = await getLibraryUsageGuidance(slug, topic);
      if (!guidance) {
        return {
          isError: true,
          content: [
            {
              type: "text" as const,
              text: `No published library found for "${slug}". Use search_libraries first to verify the slug.`,
            },
          ],
        };
      }
      return jsonContent(guidance);
    }
  );

  // Resources (read-only)
  server.registerResource(
    "catalog",
    "uidex://catalog",
    {
      title: "UIDEX Published Catalog",
      description: "Live JSON overview of published UI libraries in UIDEX.",
      mimeType: "application/json",
    },
    async (uri) => {
      const summary = await getCatalogSummaryResource();
      return {
        contents: [
          {
            uri: uri.href,
            mimeType: "application/json",
            text: JSON.stringify(summary, null, 2),
          },
        ],
      };
    }
  );

  server.registerResource(
    "categories",
    "uidex://categories",
    {
      title: "UIDEX Categories",
      description:
        "UI library categories and Design Skill categories indexed in UIDEX.",
      mimeType: "application/json",
    },
    async (uri) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "application/json",
          text: JSON.stringify(
            {
              libraryCategories: CATEGORIES,
              designSkillCategories: SKILL_CATEGORIES,
            },
            null,
            2
          ),
        },
      ],
    })
  );

  server.registerResource(
    "design-skills",
    "uidex://design-skills",
    {
      title: "UIDEX Design Skills",
      description: "Published Agent Skills (SKILL.md) available in UIDEX.",
      mimeType: "application/json",
    },
    async (uri) => {
      const skills = await queryPublishedSkills({ limit: 50 });
      return {
        contents: [
          {
            uri: uri.href,
            mimeType: "application/json",
            text: JSON.stringify(
              {
                totalPublished: skills.total,
                skills: skills.items.map((s) => ({
                  slug: s.slug,
                  name: s.name,
                  description: s.description,
                  category: s.category,
                  tags: s.tags,
                  version: s.version,
                  compatibility: s.compatibility,
                })),
              },
              null,
              2
            ),
          },
        ],
      };
    }
  );

  // Reusable Prompt
  server.registerPrompt(
    "recommend-ui-stack",
    {
      title: "Recommend UI Stack",
      description:
        "Recommend a grounded UI library and Design Skill stack using actual published entries in UIDEX.",
      argsSchema: {
        framework: z
          .string()
          .optional()
          .describe("Target framework (e.g. Next.js, React, Vue)"),
        designDirection: z
          .string()
          .optional()
          .describe("Visual direction (e.g. minimal editorial, animated SaaS, dashboard)"),
        stylingPreference: z
          .string()
          .optional()
          .describe("Preferred styling (e.g. Tailwind CSS, Headless)"),
        projectRequirements: z
          .string()
          .optional()
          .describe("Specific requirements such as forms, charts, 3D, or accessibility"),
      },
    },
    async ({
      framework,
      designDirection,
      stylingPreference,
      projectRequirements,
    }) => {
      const catalog = await getCatalogSummaryResource();
      const previewNames = catalog.libraries
        .slice(0, 15)
        .map((l) => `${l.name} (${l.slug}) [${l.frameworks.join("/")}]`)
        .join(", ");

      return {
        messages: [
          {
            role: "user",
            content: {
              type: "text",
              text: [
                "Use the UIDEX MCP tools to recommend a concrete, verified UI stack for this project.",
                "",
                `Framework: ${framework || "Any / Not specified"}`,
                `Design Direction: ${designDirection || "Clean modern UI"}`,
                `Styling Preference: ${stylingPreference || "Flexible"}`,
                `Requirements: ${projectRequirements || "General frontend UI"}`,
                "",
                "Instructions:",
                "1. Call `search_libraries` with relevant filters, then `compare_libraries` on the top 2–3 candidates.",
                "2. Call `get_library_usage` for the chosen libraries and never fabricate installation commands.",
                "3. Call `search_design_skills` and `get_design_skill` to pull relevant SKILL.md guidance.",
                `4. Ground every recommendation strictly in verified UIDEX catalog items (sample indexed libraries: ${previewNames}).`,
              ].join("\n"),
            },
          },
        ],
      };
    }
  );

  return server;
}

