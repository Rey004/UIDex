import fs from "node:fs";
import path from "node:path";
import {
  SKILL_CATEGORIES,
  type DesignSkillRecord,
  type DesignSkillReference,
  type SkillQueryParams,
  type SkillStatus,
} from "@/lib/types/skill";
import { buildZipArchive } from "@/lib/utils/zip";

const SKILLS_DIR = path.join(process.cwd(), "content", "skills");

function parseInlineArray(raw: string): string[] {
  const trimmed = raw.trim();
  if (!trimmed.startsWith("[") || !trimmed.endsWith("]")) return [];
  const inner = trimmed.slice(1, -1).trim();
  if (!inner) return [];
  return inner
    .split(",")
    .map((item) => item.trim().replace(/^["']|["']$/g, ""))
    .filter(Boolean);
}

function unquote(val: string): string {
  return val
    .trim()
    .replace(/^["']|["']$/g, "")
    .replace(/\\"/g, '"');
}

function parseSkillMarkdown(
  slugDirName: string,
  rawContent: string,
  references: DesignSkillReference[],
  mtimeIso: string
): DesignSkillRecord | null {
  const match = rawContent.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) return null;

  const frontmatterRaw = match[1];
  const body = match[2].trim();
  const meta: Record<string, string> = {};

  for (const line of frontmatterRaw.split(/\r?\n/)) {
    const colon = line.indexOf(":");
    if (colon === -1) continue;
    const key = line.slice(0, colon).trim();
    const val = line.slice(colon + 1).trim();
    meta[key] = val;
  }

  const slug = unquote(meta.name || slugDirName) || slugDirName;
  const statusRaw = unquote(meta.status || "published").toLowerCase();
  const status: SkillStatus = statusRaw === "draft" ? "draft" : "published";

  return {
    id: slug,
    slug,
    name: unquote(meta.title || slug),
    description: unquote(meta.description || ""),
    whenToUse: unquote(meta.whenToUse || meta.description || ""),
    category: unquote(meta.category || "design-systems"),
    tags: parseInlineArray(meta.tags || "[]"),
    instructions: body,
    references,
    author: unquote(meta.author || "uidex Curators"),
    version: unquote(meta.version || "1.0.0"),
    compatibility: parseInlineArray(meta.compatibility || "[]"),
    sourceUrl: meta.source ? unquote(meta.source) : null,
    license: unquote(meta.license || "MIT"),
    status,
    createdAt: mtimeIso,
    updatedAt: mtimeIso,
  };
}

function readAllSkillsFromGitHubRepo(): DesignSkillRecord[] {
  if (!fs.existsSync(SKILLS_DIR)) return [];
  const entries = fs.readdirSync(SKILLS_DIR, { withFileTypes: true });
  const records: DesignSkillRecord[] = [];

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const skillDir = path.join(SKILLS_DIR, entry.name);
    const skillFile = path.join(skillDir, "SKILL.md");
    if (!fs.existsSync(skillFile)) continue;

    const raw = fs.readFileSync(skillFile, "utf8");
    const stat = fs.statSync(skillFile);
    const mtimeIso = stat.mtime.toISOString();

    const references: DesignSkillReference[] = [];
    const refDir = path.join(skillDir, "references");
    if (fs.existsSync(refDir)) {
      for (const refFile of fs.readdirSync(refDir)) {
        if (!refFile.endsWith(".md")) continue;
        const refContent = fs.readFileSync(path.join(refDir, refFile), "utf8");
        const firstHeading = refContent.match(/^#\s+(.+)$/m);
        const title = firstHeading
          ? firstHeading[1].trim()
          : refFile.replace(/\.md$/, "");
        const strippedBody = firstHeading
          ? refContent.replace(/^#\s+.+\r?\n+/, "").trim()
          : refContent.trim();
        references.push({
          filename: refFile,
          title,
          content: strippedBody,
        });
      }
    }

    const parsed = parseSkillMarkdown(entry.name, raw, references, mtimeIso);
    if (parsed) records.push(parsed);
  }

  return records;
}

export async function queryPublishedSkills(
  params: SkillQueryParams = {}
) {
  const allPublished = readAllSkillsFromGitHubRepo().filter(
    (s) => s.status === "published"
  );

  const rawQ = params.q?.trim() ?? "";
  const tokens = rawQ ? rawQ.toLowerCase().split(/\s+/).filter(Boolean) : [];
  const tagList = Array.isArray(params.tags)
    ? params.tags
    : typeof params.tags === "string"
      ? params.tags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean)
      : [];

  const filtered = allPublished.filter((skill) => {
    if (params.category && params.category !== "all") {
      if (skill.category !== params.category) return false;
    }
    if (params.compatibility && params.compatibility !== "all") {
      const compLower = params.compatibility.toLowerCase();
      if (!skill.compatibility.some((c) => c.toLowerCase() === compLower)) {
        return false;
      }
    }
    if (tagList.length > 0) {
      const skillTagsLower = skill.tags.map((t) => t.toLowerCase());
      if (
        !tagList.every((reqTag) =>
          skillTagsLower.some((st) => st.includes(reqTag.toLowerCase()))
        )
      ) {
        return false;
      }
    }
    if (tokens.length > 0) {
      const haystack = [
        skill.name,
        skill.slug,
        skill.description,
        skill.whenToUse,
        skill.category,
        ...skill.tags,
        ...skill.compatibility,
        skill.instructions,
      ]
        .join(" ")
        .toLowerCase();
      if (!tokens.every((t) => haystack.includes(t))) return false;
    }
    return true;
  });

  const allTagSet = new Set<string>();
  for (const skill of allPublished) {
    for (const t of skill.tags) allTagSet.add(t);
  }
  const availableTags = Array.from(allTagSet).sort((a, b) =>
    a.localeCompare(b)
  );

  if (rawQ && !params.sort) {
    const qLower = rawQ.toLowerCase();
    filtered.sort((a, b) => {
      const score = (s: DesignSkillRecord) => {
        const name = s.name.toLowerCase();
        if (name === qLower || s.slug === qLower) return 1000;
        if (name.startsWith(qLower)) return 500;
        if (name.includes(qLower)) return 250;
        if (s.tags.some((t) => t.toLowerCase().includes(qLower))) return 120;
        if (s.description.toLowerCase().includes(qLower)) return 80;
        return 20;
      };
      return score(b) - score(a);
    });
  } else if (params.sort === "category") {
    filtered.sort(
      (a, b) =>
        a.category.localeCompare(b.category) || a.name.localeCompare(b.name)
    );
  } else if (params.sort === "version") {
    filtered.sort((a, b) => b.version.localeCompare(a.version));
  } else {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  }

  const total = filtered.length;
  const limit = Math.min(50, Math.max(1, params.limit ?? 30));
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const page = Math.min(Math.max(1, params.page ?? 1), totalPages);
  const skip = (page - 1) * limit;
  const pagedItems = filtered.slice(skip, skip + limit);

  return {
    items: pagedItems,
    total,
    page,
    totalPages,
    tags: availableTags,
    categories: SKILL_CATEGORIES,
  };
}

export async function getPublishedSkillBySlug(
  identifier: string
): Promise<DesignSkillRecord | null> {
  const trimmed = identifier.trim().toLowerCase();
  if (!trimmed) return null;
  const all = readAllSkillsFromGitHubRepo();
  return (
    all.find(
      (s) =>
        s.status === "published" &&
        (s.slug.toLowerCase() === trimmed || s.id.toLowerCase() === trimmed)
    ) ?? null
  );
}

export async function getAllPublishedSkillSlugs(): Promise<string[]> {
  return readAllSkillsFromGitHubRepo()
    .filter((s) => s.status === "published")
    .map((s) => s.slug);
}

export async function getPublishedSkillsBySlugs(
  slugs: string[]
): Promise<DesignSkillRecord[]> {
  if (!slugs.length) return [];
  const published = readAllSkillsFromGitHubRepo().filter(
    (s) => s.status === "published"
  );
  const bySlug = new Map(published.map((s) => [s.slug, s]));
  return slugs
    .map((slug) => bySlug.get(slug))
    .filter((item): item is DesignSkillRecord => Boolean(item));
}

export function buildSkillMarkdownFile(skill: DesignSkillRecord): string {
  const frontmatter = [
    "---",
    `name: ${skill.slug}`,
    `title: "${skill.name.replace(/"/g, '\\"')}"`,
    `description: "${skill.description.replace(/"/g, '\\"')}"`,
    `whenToUse: "${skill.whenToUse.replace(/"/g, '\\"')}"`,
    `category: ${skill.category}`,
    `version: "${skill.version}"`,
    `author: "${skill.author.replace(/"/g, '\\"')}"`,
    `license: ${skill.license}`,
    `status: ${skill.status}`,
    `compatibility: [${skill.compatibility.map((c) => `"${c}"`).join(", ")}]`,
    `tags: [${skill.tags.map((t) => `"${t}"`).join(", ")}]`,
    skill.sourceUrl ? `source: ${skill.sourceUrl}` : null,
    "---",
  ]
    .filter(Boolean)
    .join("\n");

  return `${frontmatter}\n\n# ${skill.name}\n\n${skill.description}\n\n## When to Use\n\n${skill.whenToUse}\n\n${skill.instructions.trim()}\n`;
}

export function buildSkillPackageZip(skill: DesignSkillRecord): Buffer {
  const root = skill.slug;
  const entries = [
    {
      name: `${root}/SKILL.md`,
      content: buildSkillMarkdownFile(skill),
    },
    ...skill.references.map((ref) => ({
      name: `${root}/references/${ref.filename}`,
      content: `# ${ref.title}\n\n${ref.content.trim()}\n`,
    })),
    {
      name: `${root}/assets/README.md`,
      content: `# ${skill.name} Assets\n\nPlace project-specific examples or token presets referenced alongside SKILL.md here.\n`,
    },
  ];

  return buildZipArchive(entries);
}
