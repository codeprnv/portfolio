"use client";

import * as React from "react";
import { Download, Printer } from "lucide-react";

interface ResumeActionsProps {
  updatedAt: string;
}

/**
 * Print-hidden action toolbar above the printable A4 resume sheet.
 */
export function ResumeActions({ updatedAt }: ResumeActionsProps) {
  return (
    <div className="mb-6 flex flex-col justify-between gap-3 border-b border-[var(--border-subtle)] pb-4 sm:flex-row sm:items-center print:hidden">
      <div className="flex items-center gap-2 font-mono text-xs text-[var(--text-secondary)]">
        <span className="font-medium text-[var(--text-primary)]">Resume</span>
        <span aria-hidden="true" className="text-[var(--text-muted)]">
          ·
        </span>
        <span className="text-[var(--text-muted)]">Updated {updatedAt}</span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <a
          href="/Pranav_Pradhan_Resume.pdf"
          download="Pranav_Pradhan_Resume.pdf"
          className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
        >
          <Download className="h-3.5 w-3.5 text-[var(--accent)]" strokeWidth={1.5} />
          <span>Download PDF</span>
        </a>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[var(--accent)]/40 bg-[var(--accent-soft)] px-3 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]"
        >
          <Printer className="h-3.5 w-3.5 text-[var(--accent)]" strokeWidth={1.5} />
          <span>Print / Save PDF</span>
        </button>
      </div>
    </div>
  );
}
