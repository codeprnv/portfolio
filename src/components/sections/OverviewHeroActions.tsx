"use client";

import * as React from "react";
import Link from "next/link";
import { Briefcase, Check, Copy, FileText, FolderGit2 } from "lucide-react";
import { useCommands } from "@/components/chrome/CommandProvider";
import { Kbd } from "@/components/ui/Kbd";

/**
 * Hero action chips aligned with the global `G`-chord navigation scheme.
 */
export function OverviewHeroActions() {
  const { copyEmail, copiedEmail } = useCommands();

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <Link
        href="/projects"
        className="inline-flex h-9 items-center gap-2 rounded-md bg-[var(--text-primary)] px-3.5 text-xs font-medium text-[var(--bg-canvas)] transition-opacity hover:opacity-90"
      >
        <FolderGit2 className="h-4 w-4 shrink-0" strokeWidth={1.5} />
        <span>View Projects</span>
        <span className="hidden items-center gap-0.5 sm:inline-flex" aria-hidden="true">
          <Kbd className="border-[var(--bg-canvas)]/25 bg-[var(--bg-canvas)]/15 text-[var(--bg-canvas)]">
            G
          </Kbd>
          <Kbd className="border-[var(--bg-canvas)]/25 bg-[var(--bg-canvas)]/15 text-[var(--bg-canvas)]">
            P
          </Kbd>
        </span>
      </Link>

      <Link
        href="/experience"
        className="inline-flex h-9 items-center gap-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-hover)]"
      >
        <Briefcase className="h-4 w-4 shrink-0 text-[var(--text-secondary)]" strokeWidth={1.5} />
        <span>Experience</span>
        <span className="hidden items-center gap-0.5 sm:inline-flex" aria-hidden="true">
          <Kbd>G</Kbd>
          <Kbd>E</Kbd>
        </span>
      </Link>

      <Link
        href="/resume"
        className="inline-flex h-9 items-center gap-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-hover)]"
      >
        <FileText className="h-4 w-4 shrink-0 text-[var(--text-secondary)]" strokeWidth={1.5} />
        <span>Resume</span>
        <span className="hidden items-center gap-0.5 sm:inline-flex" aria-hidden="true">
          <Kbd>G</Kbd>
          <Kbd>R</Kbd>
        </span>
      </Link>

      <button
        type="button"
        onClick={() => void copyEmail()}
        className="inline-flex h-9 items-center gap-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-hover)]"
      >
        {copiedEmail ? (
          <Check className="h-4 w-4 shrink-0 text-[var(--status-ok)]" strokeWidth={1.5} />
        ) : (
          <Copy className="h-4 w-4 shrink-0 text-[var(--text-secondary)]" strokeWidth={1.5} />
        )}
        <span>{copiedEmail ? "Copied Email" : "Copy Email"}</span>
      </button>
    </div>
  );
}
