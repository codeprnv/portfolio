import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import { ExperienceTimeline } from "@/components/sections/ExperienceTimeline";
import { getResumeData } from "@/lib/content";

export const metadata: Metadata = {
  title: "Experience — Pranav Pradhan",
  description:
    "Enterprise application support automation at TCS, self-hosted distributed systems architecture, and computer science foundations.",
};

export default function ExperiencePage() {
  const resume = getResumeData();

  return (
    <main className="mx-auto max-w-[1040px] px-4 py-10 sm:px-6">
      <header className="mb-8 flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-6 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
            Experience
          </h1>
          <p className="mt-1.5 max-w-[66ch] text-sm leading-relaxed text-[var(--text-secondary)]">
            Enterprise L2 operations &amp; Copilot Studio automation by day; self-hosted
            microservices &amp; cloud infrastructure by night.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/resume"
            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
          >
            <FileText className="h-3.5 w-3.5 text-[var(--accent)]" strokeWidth={1.5} />
            <span>View Full Resume</span>
          </Link>
          <Link
            href="/contact?topic=nda-walkthrough"
            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[var(--accent)]/40 bg-[var(--accent-soft)] px-3 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]"
          >
            <span>Request NDA Walkthrough</span>
            <ArrowRight className="h-3.5 w-3.5 text-[var(--accent)]" strokeWidth={1.5} />
          </Link>
        </div>
      </header>

      <ExperienceTimeline experience={resume.experience} education={resume.education} />
    </main>
  );
}
