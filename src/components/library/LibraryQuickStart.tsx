"use client";

import React, { useState } from "react";
import { Check, Copy, ExternalLink, Sparkles, Terminal } from "lucide-react";

interface LibraryQuickStartProps {
  name: string;
  installCommand: string | null;
  docsUrl: string | null;
  websiteUrl: string;
  frameworks: string[];
  isInspiration: boolean;
}

export function LibraryQuickStart({
  name,
  installCommand,
  docsUrl,
  websiteUrl,
  frameworks,
  isInspiration,
}: LibraryQuickStartProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!installCommand) return;
    try {
      await navigator.clipboard.writeText(installCommand);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  if (isInspiration) {
    return (
      <section className="mt-8 rounded-2xl border border-blue-200/80 bg-white p-6 shadow-2xs sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-blue-600">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-pixel text-xl text-slate-950">
                How to Use This Inspiration Gallery
              </h2>
              <p className="text-xs text-slate-500">
                UI &amp; Portfolio Inspiration showcase — no package installation needed
              </p>
            </div>
          </div>
          <span className="rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1 font-mono text-[11px] font-semibold text-blue-700">
            UI &amp; Portfolio Inspiration
          </span>
        </div>

        <ol className="mt-5 grid gap-4 sm:grid-cols-3">
          <li className="rounded-xl border border-slate-200/80 bg-[#FAFBFD] p-4">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-blue-600 font-mono text-xs font-bold text-white">
              1
            </span>
            <h3 className="mt-2.5 text-sm font-semibold text-slate-950">
              Browse Curated Examples
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Open {name} to explore real-world layouts, typography, motion, and
              visual hierarchy.
            </p>
          </li>

          <li className="rounded-xl border border-slate-200/80 bg-[#FAFBFD] p-4">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-blue-600 font-mono text-xs font-bold text-white">
              2
            </span>
            <h3 className="mt-2.5 text-sm font-semibold text-slate-950">
              Save for Reference
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Click Bookmark above to organize this inspiration site in your
              local uidex folders.
            </p>
          </li>

          <li className="rounded-xl border border-slate-200/80 bg-[#FAFBFD] p-4">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-blue-600 font-mono text-xs font-bold text-white">
              3
            </span>
            <h3 className="mt-2.5 text-sm font-semibold text-slate-950">
              Build Faster with Skills
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Pair references with uidex UI Libraries and Design Skills to ship
              polished interfaces.
            </p>
          </li>
        </ol>
      </section>
    );
  }

  const targetDocsUrl = docsUrl?.trim() || websiteUrl;
  const frameworkHint =
    frameworks.length > 0 ? frameworks.slice(0, 3).join(", ") : "modern web apps";

  return (
    <section className="mt-8 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-2xs sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-blue-600">
            <Terminal className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-pixel text-xl text-slate-950">
              Quick Installation Guide
            </h2>
            <p className="text-xs text-slate-500">
              Step-by-step setup for beginners · Works with {frameworkHint}
            </p>
          </div>
        </div>
        <a
          href={targetDocsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-[#FAFBFD] px-3 py-1.5 font-mono text-xs font-medium text-slate-700 hover:border-blue-300 hover:text-blue-700"
        >
          <span>Official Guide</span>
          <ExternalLink className="h-3 w-3" aria-hidden="true" />
        </a>
      </div>

      <ol className="mt-5 grid gap-4 md:grid-cols-3">
        <li className="rounded-xl border border-slate-200/80 bg-[#FAFBFD] p-4">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-blue-600 font-mono text-xs font-bold text-white">
            1
          </span>
          <h3 className="mt-2.5 text-sm font-semibold text-slate-950">
            Prepare Your Project
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            Open your terminal inside your project folder ({frameworkHint}). Make
            sure Node.js is installed if you are using npm or npx.
          </p>
        </li>

        <li className="rounded-xl border border-slate-200/80 bg-[#FAFBFD] p-4">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-blue-600 font-mono text-xs font-bold text-white">
            2
          </span>
          <h3 className="mt-2.5 text-sm font-semibold text-slate-950">
            {installCommand ? "Run the Install Command" : "Get the Official Snippet"}
          </h3>
          {installCommand ? (
            <div className="mt-2">
              <div className="flex items-center justify-between gap-2 rounded-lg border border-slate-800 bg-[#0B1220] px-2.5 py-2 text-blue-100">
                <code className="truncate font-mono text-[11px]">
                  {installCommand}
                </code>
                <button
                  type="button"
                  onClick={handleCopy}
                  aria-label="Copy install command"
                  className="inline-flex shrink-0 items-center gap-1 rounded bg-white/10 px-2 py-1 font-mono text-[10px] font-medium text-white hover:bg-blue-600"
                >
                  {copied ? (
                    <Check className="h-3 w-3 text-blue-300" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3 w-3" aria-hidden="true" />
                  )}
                  <span>{copied ? "Copied" : "Copy"}</span>
                </button>
              </div>
              <p className="mt-1.5 text-[11px] text-slate-500">
                Paste this command into your project terminal and press Enter.
              </p>
            </div>
          ) : (
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Follow the{" "}
              <a
                href={targetDocsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-blue-600 hover:underline"
              >
                official {name} docs
              </a>{" "}
              for the latest install command or copy-paste component snippet.
            </p>
          )}
        </li>

        <li className="rounded-xl border border-slate-200/80 bg-[#FAFBFD] p-4">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-blue-600 font-mono text-xs font-bold text-white">
            3
          </span>
          <h3 className="mt-2.5 text-sm font-semibold text-slate-950">
            Import &amp; Customize
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            Import your first component or CSS utility, start your dev server, and
            adjust colors or spacing to match your theme.
          </p>
        </li>
      </ol>
    </section>
  );
}
