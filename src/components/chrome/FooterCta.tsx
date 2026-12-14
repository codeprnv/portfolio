"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { useCommands } from "./CommandProvider";

/**
 * Quiet conversion strip rendered above the sticky bottom status bar on every route.
 */
export function FooterCta() {
  const { siteConfig, copyEmail, copiedEmail } = useCommands();

  return (
    <section
      aria-label="Quick contact links"
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] print:hidden"
    >
      <div className="mx-auto flex max-w-[1040px] flex-col items-start justify-between gap-3 px-4 py-5 sm:flex-row sm:items-center sm:px-6">
        <div className="space-y-0.5">
          <p className="text-xs font-medium text-[var(--text-primary)]">
            {siteConfig.availability.label}
          </p>
          <p className="font-mono text-[11px] text-[var(--text-muted)]">
            {siteConfig.owner.location} · {siteConfig.owner.email}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/contact"
            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[var(--accent)]/40 bg-[var(--accent-soft)] px-3 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]"
          >
            <Mail className="h-3.5 w-3.5 text-[var(--accent)]" strokeWidth={1.5} />
            <span>Send Message</span>
          </Link>

          <button
            type="button"
            onClick={() => void copyEmail()}
            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            {copiedEmail ? (
              <Check className="h-3.5 w-3.5 text-[var(--status-ok)]" strokeWidth={1.5} />
            ) : (
              <Copy className="h-3.5 w-3.5" strokeWidth={1.5} />
            )}
            <span>{copiedEmail ? "Copied" : "Copy Email"}</span>
          </button>

          <a
            href={siteConfig.owner.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex h-8 items-center gap-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            <span>GitHub</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={1.5}
            />
          </a>

          <a
            href={siteConfig.owner.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex h-8 items-center gap-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            <span>LinkedIn</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={1.5}
            />
          </a>
        </div>
      </div>
    </section>
  );
}
