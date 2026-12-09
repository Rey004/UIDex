import React, { Suspense } from "react";
import type { Metadata } from "next";
import { cacheLife, cacheTag } from "next/cache";
import { queryPublishedSkills } from "@/lib/services/skill.service";
import { SkillsClient } from "@/components/skills/SkillsClient";

export const metadata: Metadata = {
  title: "Design Skills",
  description:
    "Browse reusable Agent Skills (SKILL.md) instruction packs for dashboard design, typography, accessibility, responsive layouts, and UI engineering.",
};

async function getCachedSkills() {
  "use cache";
  cacheTag("skills");
  cacheLife("minutes");
  return await queryPublishedSkills({ limit: 30, page: 1 });
}

async function SkillsContent() {
  const data = await getCachedSkills();
  return (
    <SkillsClient
      initialSkills={data.items}
      initialTotal={data.total}
      initialPage={data.page}
      availableTags={data.tags ?? []}
    />
  );
}

export default function SkillsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="mx-auto h-10 w-64 animate-pulse rounded-xl bg-slate-200/80" />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="h-56 animate-pulse rounded-2xl border border-slate-200 bg-white"
              />
            ))}
          </div>
        </div>
      }
    >
      <SkillsContent />
    </Suspense>
  );
}

