"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowUp, Search } from "lucide-react";

export function HeroSearchBar() {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === "/" &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    router.push(trimmed ? `/explore?q=${encodeURIComponent(trimmed)}` : "/explore");
  };

  return (
    <div className="relative z-30 mx-auto w-full max-w-2xl">
      <form
        onSubmit={handleSubmit}
        role="search"
        aria-label="Search UI libraries"
        className="group relative flex items-center gap-3 rounded-full border border-slate-200/95 bg-white py-2.5 pr-2.5 pl-5 shadow-[0_28px_72px_-8px_rgba(11,18,32,0.44),0_14px_32px_-6px_rgba(37,99,235,0.28)] transition-all focus-within:border-blue-400 focus-within:shadow-[0_32px_80px_-8px_rgba(11,18,32,0.5),0_16px_36px_-6px_rgba(37,99,235,0.36)]"
      >
        <Search
          className="h-5 w-5 shrink-0 text-slate-400 transition-colors group-focus-within:text-blue-600"
          aria-hidden="true"
        />
        <input
          ref={inputRef}
          type="search"
          enterKeyHint="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              setQuery("");
              inputRef.current?.blur();
            }
          }}
          placeholder="Search libraries, frameworks, styling, or icons..."
          className="w-full bg-transparent text-base text-slate-900 placeholder:text-slate-400 focus:outline-none sm:text-[17px] [&::-webkit-search-cancel-button]:hidden"
        />
        <button
          type="submit"
          aria-label="Search directory"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white shadow-xs transition-all hover:bg-blue-700 active:scale-95"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}
