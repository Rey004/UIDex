"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
} from "react";

export interface BookmarkItem {
  slug: string;
  addedAt: string;
  collectionId?: string;
}

export interface RecentViewItem {
  slug: string;
  viewedAt: string;
}

interface UserLibraryContextValue {
  bookmarks: BookmarkItem[];
  recentViews: RecentViewItem[];
  hydrated: boolean;
  isBookmarked: (slug: string) => boolean;
  toggleBookmark: (slug: string) => void;
  clearBookmarks: () => void;
  recordView: (slug: string) => void;
  clearRecentViews: () => void;
}

const BOOKMARKS_KEY = "atlasui:bookmarks:v1";
const RECENT_KEY = "atlasui:recent:v1";
const LOCAL_EVENT = "atlasui:storage-change";
const MAX_RECENT = 12;

const EMPTY_LIST: never[] = [];
const cachedParsed = new Map<string, { raw: string | null; value: unknown[] }>();

const UserLibraryContext = createContext<UserLibraryContextValue | null>(null);

function subscribeStore(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback();
  window.addEventListener("storage", handler);
  window.addEventListener(LOCAL_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(LOCAL_EVENT, handler);
  };
}

function readCachedStorage<T>(key: string): T[] {
  if (typeof window === "undefined") return EMPTY_LIST as T[];
  try {
    const raw = window.localStorage.getItem(key);
    const cached = cachedParsed.get(key);
    if (cached && cached.raw === raw) {
      return cached.value as T[];
    }
    const parsed = raw ? JSON.parse(raw) : [];
    const value = Array.isArray(parsed) ? parsed : [];
    cachedParsed.set(key, { raw, value });
    return value as T[];
  } catch {
    return EMPTY_LIST as T[];
  }
}

function writeStorage<T>(key: string, data: T[]) {
  if (typeof window === "undefined") return;
  try {
    const raw = JSON.stringify(data);
    window.localStorage.setItem(key, raw);
    cachedParsed.set(key, { raw, value: data });
    window.dispatchEvent(new Event(LOCAL_EVENT));
  } catch {
    // Ignore storage quota errors
  }
}

function subscribeNoop() {
  return () => {};
}

export function UserLibraryProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const hydrated = useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false
  );

  const bookmarks = useSyncExternalStore(
    subscribeStore,
    () => readCachedStorage<BookmarkItem>(BOOKMARKS_KEY),
    () => EMPTY_LIST as BookmarkItem[]
  );

  const recentViews = useSyncExternalStore(
    subscribeStore,
    () => readCachedStorage<RecentViewItem>(RECENT_KEY),
    () => EMPTY_LIST as RecentViewItem[]
  );

  const bookmarkSet = useMemo(
    () => new Set(bookmarks.map((b) => b.slug)),
    [bookmarks]
  );

  const isBookmarked = useCallback(
    (slug: string) => bookmarkSet.has(slug),
    [bookmarkSet]
  );

  const toggleBookmark = useCallback((slug: string) => {
    const prev = readCachedStorage<BookmarkItem>(BOOKMARKS_KEY);
    const exists = prev.some((item) => item.slug === slug);
    const action: "add" | "remove" = exists ? "remove" : "add";
    const next = exists
      ? prev.filter((item) => item.slug !== slug)
      : [{ slug, addedAt: new Date().toISOString() }, ...prev];

    writeStorage(BOOKMARKS_KEY, next);

    fetch(`/api/libraries/${encodeURIComponent(slug)}/bookmark`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action }),
    }).catch(() => undefined);
  }, []);

  const clearBookmarks = useCallback(() => {
    writeStorage<BookmarkItem>(BOOKMARKS_KEY, []);
  }, []);

  const recordView = useCallback((slug: string) => {
    const prev = readCachedStorage<RecentViewItem>(RECENT_KEY);
    const filtered = prev.filter((item) => item.slug !== slug);
    const next = [
      { slug, viewedAt: new Date().toISOString() },
      ...filtered,
    ].slice(0, MAX_RECENT);

    writeStorage(RECENT_KEY, next);

    fetch(`/api/libraries/${encodeURIComponent(slug)}/view`, {
      method: "POST",
    }).catch(() => undefined);
  }, []);

  const clearRecentViews = useCallback(() => {
    writeStorage<RecentViewItem>(RECENT_KEY, []);
  }, []);

  const value = useMemo<UserLibraryContextValue>(
    () => ({
      bookmarks,
      recentViews,
      hydrated,
      isBookmarked,
      toggleBookmark,
      clearBookmarks,
      recordView,
      clearRecentViews,
    }),
    [
      bookmarks,
      recentViews,
      hydrated,
      isBookmarked,
      toggleBookmark,
      clearBookmarks,
      recordView,
      clearRecentViews,
    ]
  );

  return (
    <UserLibraryContext.Provider value={value}>
      {children}
    </UserLibraryContext.Provider>
  );
}

export function useUserLibrary() {
  const ctx = useContext(UserLibraryContext);
  if (!ctx) {
    throw new Error("useUserLibrary must be used within UserLibraryProvider");
  }
  return ctx;
}
