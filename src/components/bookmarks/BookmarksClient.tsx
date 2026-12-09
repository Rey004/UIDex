"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Bookmark,
  Check,
  Download,
  Folder,
  FolderPlus,
  History,
  Pencil,
  Plus,
  Sparkles,
  Trash2,
} from "lucide-react";
import { useUserLibrary } from "@/components/providers/UserLibraryProvider";
import type { LibraryRecord } from "@/lib/types/library";
import type { DesignSkillRecord } from "@/lib/types/skill";
import { LibraryCard } from "@/components/library/LibraryCard";
import { SkillCard } from "@/components/skills/SkillCard";

type ActiveTab = "libraries" | "skills" | "folders" | "recent";

export function BookmarksClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawTab = searchParams.get("tab");
  const activeTab: ActiveTab =
    rawTab === "skills" || rawTab === "folders" || rawTab === "recent"
      ? rawTab
      : "libraries";

  const {
    bookmarks,
    skillBookmarks,
    folders,
    recentViews,
    hydrated,
    clearBookmarks,
    clearSkillBookmarks,
    createFolder,
    renameFolder,
    deleteFolder,
    toggleItemInFolder,
    clearRecentViews,
  } = useUserLibrary();

  const [savedLibraries, setSavedLibraries] = useState<LibraryRecord[]>([]);
  const [savedSkills, setSavedSkills] = useState<DesignSkillRecord[]>([]);
  const [recentLibraries, setRecentLibraries] = useState<LibraryRecord[]>([]);
  const [loading, setLoading] = useState(false);

  const [newFolderName, setNewFolderName] = useState("");
  const [selectedFolderId, setSelectedFolderId] = useState<string | null>(null);
  const [editingFolderId, setEditingFolderId] = useState<string | null>(null);
  const [editingFolderName, setEditingFolderName] = useState("");

  const bookmarkSlugs = bookmarks.map((b) => b.slug).join(",");
  const skillSlugs = skillBookmarks.map((b) => b.slug).join(",");
  const recentSlugs = recentViews.map((r) => r.slug).join(",");

  useEffect(() => {
    if (!hydrated) return;
    let cancelled = false;

    const load = async () => {
      if (!bookmarkSlugs && !skillSlugs && !recentSlugs) return;
      setLoading(true);
      try {
        const [savedRes, skillsRes, recentRes] = await Promise.all([
          bookmarkSlugs
            ? fetch(
                `/api/libraries?slugs=${encodeURIComponent(bookmarkSlugs)}`
              ).then((r) => (r.ok ? r.json() : { items: [] }))
            : Promise.resolve({ items: [] }),
          skillSlugs
            ? fetch(
                `/api/skills?slugs=${encodeURIComponent(skillSlugs)}`
              ).then((r) => (r.ok ? r.json() : { items: [] }))
            : Promise.resolve({ items: [] }),
          recentSlugs
            ? fetch(
                `/api/libraries?slugs=${encodeURIComponent(recentSlugs)}`
              ).then((r) => (r.ok ? r.json() : { items: [] }))
            : Promise.resolve({ items: [] }),
        ]);

        if (!cancelled) {
          setSavedLibraries(savedRes.items ?? []);
          setSavedSkills(skillsRes.items ?? []);
          setRecentLibraries(recentRes.items ?? []);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    load();
    return () => {
      cancelled = true;
    };
  }, [hydrated, bookmarkSlugs, skillSlugs, recentSlugs]);

  const visibleSavedLibraries = bookmarkSlugs ? savedLibraries : [];
  const visibleSavedSkills = skillSlugs ? savedSkills : [];
  const visibleRecent = recentSlugs ? recentLibraries : [];

  const activeFolder =
    folders.find((f) => f.id === selectedFolderId) ?? folders[0] ?? null;

  const setTab = (tab: ActiveTab) => {
    router.replace(tab === "libraries" ? "/bookmarks" : `/bookmarks?tab=${tab}`, {
      scroll: false,
    });
  };

  const handleCreateFolder = (e: React.FormEvent) => {
    e.preventDefault();
    const created = createFolder(newFolderName);
    if (created) {
      setNewFolderName("");
      setSelectedFolderId(created.id);
      if (activeTab !== "folders") setTab("folders");
    }
  };

  const handleExportJson = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      libraries: visibleSavedLibraries.map((lib) => ({
        name: lib.name,
        slug: lib.slug,
        websiteUrl: lib.websiteUrl,
        categories: lib.categories,
      })),
      skills: visibleSavedSkills.map((sk) => ({
        name: sk.name,
        slug: sk.slug,
        category: sk.category,
        version: sk.version,
      })),
      folders,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "uidex-bookmarks.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end">
        <div>
          <span className="font-mono text-xs font-medium tracking-wider text-blue-600 uppercase">
            Local Browser Storage
          </span>
          <h1 className="font-pixel mt-1 text-3xl text-slate-950 sm:text-4xl">
            Bookmarks, Folders &amp; History
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Save UI libraries and Design Skills into custom folders stored
            locally in your browser—no cloud account required.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(visibleSavedLibraries.length > 0 ||
            visibleSavedSkills.length > 0 ||
            folders.length > 0) && (
            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:border-blue-300 hover:text-blue-700"
            >
              <Download className="h-3.5 w-3.5" />
              Export JSON
            </button>
          )}
          {activeTab === "libraries" && visibleSavedLibraries.length > 0 && (
            <button
              type="button"
              onClick={clearBookmarks}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 hover:border-red-200 hover:text-red-600"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Clear Libraries
            </button>
          )}
          {activeTab === "skills" && visibleSavedSkills.length > 0 && (
            <button
              type="button"
              onClick={clearSkillBookmarks}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 hover:border-red-200 hover:text-red-600"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Clear Skills
            </button>
          )}
          {activeTab === "recent" && visibleRecent.length > 0 && (
            <button
              type="button"
              onClick={clearRecentViews}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 hover:border-red-200 hover:text-red-600"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Clear History
            </button>
          )}
        </div>
      </div>

      {/* Tabs + Quick Folder Creation */}
      <div className="mt-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div className="flex flex-wrap gap-1.5 rounded-2xl border border-slate-200 bg-white p-1">
          <button
            type="button"
            onClick={() => setTab("libraries")}
            className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm ${
              activeTab === "libraries"
                ? "bg-slate-950 text-white"
                : "text-slate-600 hover:text-slate-950"
            }`}
          >
            <Bookmark className="h-4 w-4" />
            <span>Libraries</span>
            <span className="rounded-md bg-blue-500/20 px-1.5 py-0.5 font-mono text-xs">
              {hydrated ? bookmarks.length : 0}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setTab("skills")}
            className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm ${
              activeTab === "skills"
                ? "bg-slate-950 text-white"
                : "text-slate-600 hover:text-slate-950"
            }`}
          >
            <Sparkles className="h-4 w-4" />
            <span>Skills</span>
            <span className="rounded-md bg-blue-500/20 px-1.5 py-0.5 font-mono text-xs">
              {hydrated ? skillBookmarks.length : 0}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setTab("folders")}
            className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm ${
              activeTab === "folders"
                ? "bg-slate-950 text-white"
                : "text-slate-600 hover:text-slate-950"
            }`}
          >
            <Folder className="h-4 w-4" />
            <span>Folders</span>
            <span className="rounded-md bg-blue-500/20 px-1.5 py-0.5 font-mono text-xs">
              {hydrated ? folders.length : 0}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setTab("recent")}
            className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm ${
              activeTab === "recent"
                ? "bg-slate-950 text-white"
                : "text-slate-600 hover:text-slate-950"
            }`}
          >
            <History className="h-4 w-4" />
            <span>Recent</span>
            <span className="rounded-md bg-blue-500/20 px-1.5 py-0.5 font-mono text-xs">
              {hydrated ? recentViews.length : 0}
            </span>
          </button>
        </div>

        {/* Create Folder Form */}
        <form onSubmit={handleCreateFolder} className="flex items-center gap-2">
          <input
            type="text"
            value={newFolderName}
            onChange={(e) => setNewFolderName(e.target.value)}
            placeholder="New folder name (e.g. SaaS Stack)"
            maxLength={50}
            aria-label="New bookmark folder name"
            className="w-full min-w-[200px] rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-400 focus:outline-none sm:w-64"
          />
          <button
            type="submit"
            disabled={!newFolderName.trim()}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:pointer-events-none disabled:opacity-45"
          >
            <FolderPlus className="h-4 w-4" aria-hidden="true" />
            <span>Create</span>
          </button>
        </form>
      </div>

      {/* Main Content */}
      <div className="mt-6">
        {!hydrated || loading ? (
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="h-64 animate-pulse rounded-2xl border border-slate-200 bg-white"
              />
            ))}
          </div>
        ) : activeTab === "libraries" ? (
          visibleSavedLibraries.length > 0 ? (
            <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
              {visibleSavedLibraries.map((lib) => (
                <div key={lib.id} className="flex flex-col gap-2">
                  <LibraryCard library={lib} compactMobile />
                  {folders.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-200/80 bg-white px-2.5 py-1.5">
                      <span className="font-mono text-[10px] text-slate-400">
                        Folders:
                      </span>
                      {folders.map((folder) => {
                        const inFolder = folder.librarySlugs.includes(lib.slug);
                        return (
                          <button
                            key={folder.id}
                            type="button"
                            onClick={() =>
                              toggleItemInFolder(folder.id, "library", lib.slug)
                            }
                            className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[10px] font-medium transition-colors ${
                              inFolder
                                ? "border-blue-600 bg-blue-600 text-white"
                                : "border-slate-200 bg-[#FAFBFD] text-slate-600 hover:border-blue-300"
                            }`}
                          >
                            {inFolder ? (
                              <Check className="h-2.5 w-2.5" />
                            ) : (
                              <Plus className="h-2.5 w-2.5" />
                            )}
                            <span>{folder.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
              <Bookmark className="mx-auto h-8 w-8 text-blue-400" />
              <h2 className="font-pixel mt-3 text-xl text-slate-900">
                No saved libraries yet
              </h2>
              <p className="mt-1.5 text-sm text-slate-500">
                Click the bookmark icon on any UI library card to save it here
                locally.
              </p>
              <Link
                href="/explore"
                className="mt-5 inline-flex items-center rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
              >
                Explore Libraries
              </Link>
            </div>
          )
        ) : activeTab === "skills" ? (
          visibleSavedSkills.length > 0 ? (
            <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
              {visibleSavedSkills.map((skill) => (
                <div key={skill.id} className="flex flex-col gap-2">
                  <SkillCard skill={skill} compactMobile />
                  {folders.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-200/80 bg-white px-2.5 py-1.5">
                      <span className="font-mono text-[10px] text-slate-400">
                        Folders:
                      </span>
                      {folders.map((folder) => {
                        const inFolder = folder.skillSlugs.includes(skill.slug);
                        return (
                          <button
                            key={folder.id}
                            type="button"
                            onClick={() =>
                              toggleItemInFolder(folder.id, "skill", skill.slug)
                            }
                            className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[10px] font-medium transition-colors ${
                              inFolder
                                ? "border-blue-600 bg-blue-600 text-white"
                                : "border-slate-200 bg-[#FAFBFD] text-slate-600 hover:border-blue-300"
                            }`}
                          >
                            {inFolder ? (
                              <Check className="h-2.5 w-2.5" />
                            ) : (
                              <Plus className="h-2.5 w-2.5" />
                            )}
                            <span>{folder.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
              <Sparkles className="mx-auto h-8 w-8 text-blue-400" />
              <h2 className="font-pixel mt-3 text-xl text-slate-900">
                No saved design skills yet
              </h2>
              <p className="mt-1.5 text-sm text-slate-500">
                Bookmark any SKILL.md pack in Design Skills to organize it into
                your browser folders.
              </p>
              <Link
                href="/skills"
                className="mt-5 inline-flex items-center rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
              >
                Explore Design Skills
              </Link>
            </div>
          )
        ) : activeTab === "folders" ? (
          folders.length > 0 && activeFolder ? (
            <div className="grid gap-6 lg:grid-cols-12">
              {/* Folder List Sidebar */}
              <div className="space-y-2 lg:col-span-4">
                {folders.map((folder) => {
                  const isActive = folder.id === activeFolder.id;
                  const count =
                    folder.librarySlugs.length + folder.skillSlugs.length;
                  return (
                    <div
                      key={folder.id}
                      className={`rounded-2xl border p-3.5 transition-colors ${
                        isActive
                          ? "border-[#0B1220] bg-[#0B1220] text-white shadow-[3px_3px_0_0_rgba(37,99,235,0.85)]"
                          : "border-slate-200 bg-white text-slate-900 hover:border-blue-300"
                      }`}
                    >
                      {editingFolderId === folder.id ? (
                        <form
                          onSubmit={(e) => {
                            e.preventDefault();
                            renameFolder(folder.id, editingFolderName);
                            setEditingFolderId(null);
                          }}
                          className="flex items-center gap-2"
                        >
                          <input
                            type="text"
                            value={editingFolderName}
                            onChange={(e) =>
                              setEditingFolderName(e.target.value)
                            }
                            className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs text-slate-900"
                            autoFocus
                          />
                          <button
                            type="submit"
                            className="rounded-lg bg-blue-600 px-2.5 py-1 text-xs font-medium text-white"
                          >
                            Save
                          </button>
                        </form>
                      ) : (
                        <div className="flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => setSelectedFolderId(folder.id)}
                            className="flex min-w-0 flex-1 items-center gap-2.5 text-left"
                          >
                            <Folder
                              className={`h-4 w-4 shrink-0 ${
                                isActive ? "text-blue-400" : "text-blue-600"
                              }`}
                            />
                            <div className="min-w-0">
                              <span className="block truncate text-sm font-semibold">
                                {folder.name}
                              </span>
                              <span
                                className={`font-mono text-[10px] ${
                                  isActive ? "text-slate-300" : "text-slate-500"
                                }`}
                              >
                                {folder.librarySlugs.length} libs ·{" "}
                                {folder.skillSlugs.length} skills ({count})
                              </span>
                            </div>
                          </button>
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              aria-label={`Rename ${folder.name}`}
                              onClick={() => {
                                setEditingFolderId(folder.id);
                                setEditingFolderName(folder.name);
                              }}
                              className={`rounded-lg p-1.5 ${
                                isActive
                                  ? "text-slate-300 hover:bg-white/10 hover:text-white"
                                  : "text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                              }`}
                            >
                              <Pencil className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              aria-label={`Delete ${folder.name}`}
                              onClick={() => deleteFolder(folder.id)}
                              className={`rounded-lg p-1.5 ${
                                isActive
                                  ? "text-slate-300 hover:bg-red-500/20 hover:text-red-300"
                                  : "text-slate-400 hover:bg-red-50 hover:text-red-600"
                              }`}
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Active Folder Contents & Assigner */}
              <div className="space-y-6 lg:col-span-8">
                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                    <div>
                      <h2 className="font-pixel text-2xl text-slate-950">
                        {activeFolder.name}
                      </h2>
                      <p className="text-xs text-slate-500">
                        Toggle any saved library or skill below to include it in
                        this local folder.
                      </p>
                    </div>
                    <span className="rounded-md bg-blue-50 px-2.5 py-1 font-mono text-xs font-medium text-blue-700">
                      Stored in localStorage
                    </span>
                  </div>

                  {/* Quick Toggle Chips for Saved Items */}
                  {visibleSavedLibraries.length > 0 && (
                    <div className="mt-4">
                      <span className="block font-mono text-[11px] font-semibold text-slate-500 uppercase">
                        Add / Remove Saved Libraries
                      </span>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {visibleSavedLibraries.map((lib) => {
                          const inFolder = activeFolder.librarySlugs.includes(
                            lib.slug
                          );
                          return (
                            <button
                              key={lib.slug}
                              type="button"
                              onClick={() =>
                                toggleItemInFolder(
                                  activeFolder.id,
                                  "library",
                                  lib.slug
                                )
                              }
                              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                                inFolder
                                  ? "border-blue-600 bg-blue-600 text-white"
                                  : "border-slate-200 bg-[#FAFBFD] text-slate-700 hover:border-blue-300"
                              }`}
                            >
                              {inFolder ? (
                                <Check className="h-3 w-3" />
                              ) : (
                                <Plus className="h-3 w-3" />
                              )}
                              <span>{lib.name}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {visibleSavedSkills.length > 0 && (
                    <div className="mt-4">
                      <span className="block font-mono text-[11px] font-semibold text-slate-500 uppercase">
                        Add / Remove Saved Skills
                      </span>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {visibleSavedSkills.map((sk) => {
                          const inFolder = activeFolder.skillSlugs.includes(
                            sk.slug
                          );
                          return (
                            <button
                              key={sk.slug}
                              type="button"
                              onClick={() =>
                                toggleItemInFolder(
                                  activeFolder.id,
                                  "skill",
                                  sk.slug
                                )
                              }
                              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                                inFolder
                                  ? "border-blue-600 bg-blue-600 text-white"
                                  : "border-slate-200 bg-[#FAFBFD] text-slate-700 hover:border-blue-300"
                              }`}
                            >
                              {inFolder ? (
                                <Check className="h-3 w-3" />
                              ) : (
                                <Plus className="h-3 w-3" />
                              )}
                              <span>{sk.name}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                {/* Items inside Active Folder */}
                {(() => {
                  const libsInFolder = visibleSavedLibraries.filter((l) =>
                    activeFolder.librarySlugs.includes(l.slug)
                  );
                  const skillsInFolder = visibleSavedSkills.filter((s) =>
                    activeFolder.skillSlugs.includes(s.slug)
                  );

                  if (libsInFolder.length === 0 && skillsInFolder.length === 0) {
                    return (
                      <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-10 text-center text-sm text-slate-500">
                        This folder is empty. Bookmark libraries or skills and
                        toggle them above to group them here.
                      </div>
                    );
                  }

                  return (
                    <div className="space-y-6">
                      {libsInFolder.length > 0 && (
                        <div>
                          <h3 className="mb-3 font-mono text-xs font-semibold text-slate-500 uppercase">
                            Libraries in {activeFolder.name}
                          </h3>
                          <div className="grid grid-cols-2 gap-3 sm:gap-5">
                            {libsInFolder.map((lib) => (
                              <LibraryCard
                                key={lib.id}
                                library={lib}
                                compactMobile
                              />
                            ))}
                          </div>
                        </div>
                      )}
                      {skillsInFolder.length > 0 && (
                        <div>
                          <h3 className="mb-3 font-mono text-xs font-semibold text-slate-500 uppercase">
                            Design Skills in {activeFolder.name}
                          </h3>
                          <div className="grid grid-cols-2 gap-3 sm:gap-5">
                            {skillsInFolder.map((skill) => (
                              <SkillCard
                                key={skill.id}
                                skill={skill}
                                compactMobile
                              />
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })()}
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
              <Folder className="mx-auto h-8 w-8 text-blue-400" />
              <h2 className="font-pixel mt-3 text-xl text-slate-900">
                No local folders yet
              </h2>
              <p className="mt-1.5 text-sm text-slate-500">
                Create a folder above (like &ldquo;Next.js Starter&rdquo; or
                &ldquo;Dashboard UI&rdquo;) to organize your saved libraries and
                Design Skills in localStorage.
              </p>
            </div>
          )
        ) : visibleRecent.length > 0 ? (
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
            {visibleRecent.map((lib) => (
              <LibraryCard key={lib.id} library={lib} compactMobile />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
            <History className="mx-auto h-8 w-8 text-blue-400" />
            <h2 className="font-pixel mt-3 text-xl text-slate-900">
              No browsing history yet
            </h2>
            <p className="mt-1.5 text-sm text-slate-500">
              Libraries you inspect will automatically appear here for quick
              revisits.
            </p>
            <Link
              href="/explore"
              className="mt-5 inline-flex items-center rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
            >
              Start Discovering
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
