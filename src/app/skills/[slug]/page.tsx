import React, { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { cacheLife, cacheTag } from "next/cache";
import { ArrowLeft, Cpu, FileText, FolderTree, Sparkles } from "lucide-react";
import {
  buildSkillMarkdownFile,
  getAllPublishedSkillSlugs,
  getPublishedSkillBySlug,
} from "@/lib/services/skill.service";
import { getSkillCategoryMeta } from "@/lib/types/skill";
import { SkillDetailActions } from "@/components/skills/SkillDetailActions";

export async function generateStaticParams() {
  const slugs = await getAllPublishedSkillSlugs();
  return slugs.length > 0
    ? slugs.map((slug) => ({ slug }))
    : [{ slug: "dashboard-design" }];
}

async function getCachedSkill(slug: string) {
  "use cache";
  cacheTag("skills");
  cacheLife("minutes");
  return await getPublishedSkillBySlug(slug);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const skill = await getCachedSkill(slug);
  if (!skill) return { title: "Skill Not Found" };
  return {
    title: `${skill.name} Design Skill`,
    description: skill.description,
  };
}

async function SkillDetailContent({ slug }: { slug: string }) {
  const skill = await getCachedSkill(slug);
  if (!skill) notFound();

  const catMeta = getSkillCategoryMeta(skill.category);
  const fullMarkdown = buildSkillMarkdownFile(skill);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      <Link
        href="/skills"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-blue-600"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to Design Skills</span>
      </Link>

      {/* Main Header Card */}
      <div className="mt-5 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-2xs sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1 font-mono text-xs font-semibold text-blue-700">
            <span>{catMeta?.symbol ?? "◈"}</span>
            <span>{catMeta?.label ?? skill.category}</span>
          </span>
          <span className="rounded-lg border border-slate-200 bg-[#FAFBFD] px-2.5 py-1 font-mono text-xs text-slate-600">
            v{skill.version}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1220] px-2.5 py-1 font-mono text-xs font-medium text-blue-300">
            <Cpu className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
            <span>MCP Available (`get_design_skill`)</span>
          </span>
        </div>

        <h1 className="font-pixel mt-4 text-3xl text-slate-950 sm:text-4xl">
          {skill.name}
        </h1>
        <p className="mt-2.5 max-w-3xl text-base leading-relaxed text-slate-600">
          {skill.description}
        </p>

        {/* Actions */}
        <div className="mt-6">
          <SkillDetailActions
            slug={skill.slug}
            name={skill.name}
            markdownContent={fullMarkdown}
          />
        </div>

        {/* Metadata Strip */}
        <div className="mt-6 grid gap-4 border-t border-slate-100 pt-5 sm:grid-cols-3">
          <div>
            <span className="block font-mono text-[11px] font-semibold text-slate-400 uppercase">
              Author & License
            </span>
            <p className="mt-1 text-sm font-medium text-slate-900">
              {skill.author} · {skill.license}
            </p>
          </div>
          <div>
            <span className="block font-mono text-[11px] font-semibold text-slate-400 uppercase">
              Compatible Clients
            </span>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {skill.compatibility.map((tool) => (
                <span
                  key={tool}
                  className="rounded-md border border-slate-200 bg-[#FAFBFD] px-2 py-0.5 text-xs font-medium text-slate-700"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
          <div>
            <span className="block font-mono text-[11px] font-semibold text-slate-400 uppercase">
              Tags
            </span>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {skill.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-blue-50 px-2 py-0.5 font-mono text-xs text-blue-700"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* When to Use & Package Layout */}
      <div className="mt-6 grid gap-6 md:grid-cols-12">
        <div className="rounded-2xl border border-slate-200/90 bg-white p-6 md:col-span-7">
          <h2 className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-blue-600 uppercase">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            When to Use This Skill
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-700">
            {skill.whenToUse}
          </p>

          <div className="mt-5 rounded-xl border border-slate-800 bg-[#0B1220] p-4 text-xs text-slate-200">
            <div className="flex items-center justify-between">
              <span className="font-mono font-semibold text-blue-300">
                Fetch via UIDEX MCP
              </span>
              <Link href="/mcp" className="font-mono text-blue-400 hover:underline">
                Setup Guide →
              </Link>
            </div>
            <pre className="mt-2 overflow-x-auto font-mono text-[11px] text-slate-300">
              {`Tool: get_design_skill\nArguments: { "slug": "${skill.slug}" }`}
            </pre>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200/90 bg-white p-6 md:col-span-5">
          <h2 className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-slate-900 uppercase">
            <FolderTree className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
            Agent Skills Package
          </h2>
          <pre className="mt-3 overflow-x-auto rounded-xl border border-slate-200 bg-[#FAFBFD] p-4 font-mono text-xs leading-relaxed text-slate-800">
            {[
              `${skill.slug}/`,
              "├── SKILL.md",
              ...(skill.references.length > 0
                ? [
                    "├── references/",
                    ...skill.references.map(
                      (r, i) =>
                        `│   ${
                          i === skill.references.length - 1 ? "└──" : "├──"
                        } ${r.filename}`
                    ),
                  ]
                : []),
              "└── assets/",
            ].join("\n")}
          </pre>
        </div>
      </div>

      {/* Beginner-Friendly 3-Step Install Guide */}
      <section className="mt-6 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3.5">
          <div>
            <h2 className="font-pixel text-xl text-slate-950">
              How to Install &amp; Use This Skill
            </h2>
            <p className="text-xs text-slate-500">
              3 easy steps to give your AI coding assistant these UI design rules
            </p>
          </div>
          <Link
            href="/mcp"
            className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 font-mono text-xs font-medium text-blue-700 hover:bg-blue-100"
          >
            Or Auto-Load via MCP →
          </Link>
        </div>

        <ol className="mt-4 grid gap-4 sm:grid-cols-3">
          <li className="rounded-xl border border-slate-200/80 bg-[#FAFBFD] p-4">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-blue-600 font-mono text-xs font-bold text-white">
              1
            </span>
            <h3 className="mt-2.5 text-sm font-semibold text-slate-950">
              Download or Copy
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Click <strong>Download .md</strong>, <strong>Download Bundle</strong>,
              or <strong>Copy SKILL.md</strong> at the top of this page.
            </p>
          </li>

          <li className="rounded-xl border border-slate-200/80 bg-[#FAFBFD] p-4">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-blue-600 font-mono text-xs font-bold text-white">
              2
            </span>
            <h3 className="mt-2.5 text-sm font-semibold text-slate-950">
              Add to Your Project
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Save the file at{" "}
              <code className="rounded bg-slate-200/70 px-1 py-0.5 font-mono text-[10.5px] text-slate-900">
                .agents/skills/{skill.slug}/SKILL.md
              </code>{" "}
              (or paste into Cursor / Claude project rules).
            </p>
          </li>

          <li className="rounded-xl border border-slate-200/80 bg-[#FAFBFD] p-4">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-blue-600 font-mono text-xs font-bold text-white">
              3
            </span>
            <h3 className="mt-2.5 text-sm font-semibold text-slate-950">
              Use It in Chat
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Ask your AI tool:{" "}
              <em>
                &ldquo;Follow the {skill.name} skill while building this UI.&rdquo;
              </em>
            </p>
          </li>
        </ol>
      </section>

      {/* Full SKILL.md Instructions Preview */}
      <div className="mt-6 rounded-2xl border border-slate-200/90 bg-white p-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h2 className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-slate-900 uppercase">
            <FileText className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
            Full SKILL.md Instructions
          </h2>
          <span className="font-mono text-[11px] text-slate-400">
            Agent Skills Compatible
          </span>
        </div>
        <pre className="mt-4 max-h-[540px] overflow-auto rounded-xl border border-slate-200 bg-[#FAFBFD] p-4 font-mono text-xs leading-relaxed whitespace-pre-wrap text-slate-800">
          {fullMarkdown}
        </pre>
      </div>
    </div>
  );
}

export default function SkillDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
          <div className="h-72 animate-pulse rounded-3xl border border-slate-200 bg-white" />
        </div>
      }
    >
      <SkillDetailWrapper params={params} />
    </Suspense>
  );
}

async function SkillDetailWrapper({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <SkillDetailContent slug={slug} />;
}

