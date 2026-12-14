"use client";

import { ArrowUpRight, Check, Copy, Lock } from "lucide-react";
import { useCommands } from "@/components/chrome/CommandProvider";

/**
 * Right-column direct contact actions & NDA walkthrough protocol card.
 */
export function ContactDirectChannels() {
  const { siteConfig, copyEmail, copiedEmail } = useCommands();

  return (
    <aside className="space-y-4">
      <section className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
        <h2 className="mb-3 text-sm font-semibold text-[var(--text-primary)]">Direct Channels</h2>

        <div className="mb-4 space-y-1.5 text-xs">
          <p className="inline-flex items-center gap-2 text-[var(--text-primary)]">
            <span className="h-2 w-2 rounded-full bg-[var(--status-ok)]" aria-hidden="true" />
            <span>{siteConfig.availability.label}</span>
          </p>
          <p className="font-mono text-[11px] text-[var(--text-muted)]">
            Location: {siteConfig.owner.location} ({siteConfig.owner.timezone})
          </p>
        </div>

        <div className="space-y-2.5">
          <button
            type="button"
            onClick={() => void copyEmail()}
            className="flex h-9 w-full items-center justify-center gap-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 font-mono text-xs text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
          >
            {copiedEmail ? (
              <Check className="h-3.5 w-3.5 text-[var(--status-ok)]" strokeWidth={1.5} />
            ) : (
              <Copy className="h-3.5 w-3.5 text-[var(--text-secondary)]" strokeWidth={1.5} />
            )}
            <span>{copiedEmail ? "Email Copied" : `Copy Email · ${siteConfig.owner.email}`}</span>
          </button>

          <div className="grid grid-cols-2 gap-2.5">
            <a
              href={siteConfig.owner.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center justify-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-muted)]" strokeWidth={1.5} />
            </a>
            <a
              href={siteConfig.owner.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center justify-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-muted)]" strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </section>

      <section className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
        <h2 className="mb-2 flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
          <Lock className="h-3.5 w-3.5 text-[var(--accent)]" strokeWidth={1.5} />
          <span>NDA Walkthrough Protocol</span>
        </h2>
        <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
          Live screen-share architecture walkthroughs of the Enterprise Logistics AI Triage Agent
          are available during engineering interviews. Demonstrations walk through sanitized KEDB
          matching, Copilot Studio handoffs, and state transitions without exposing client systems
          or production data.
        </p>
      </section>
    </aside>
  );
}
