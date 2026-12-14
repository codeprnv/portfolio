import * as React from "react";
import Link from "next/link";
import { MDXContent } from "@content-collections/mdx/react";
import { ArrowLeft, ArrowUpRight, FolderGit2, Globe, Lock } from "lucide-react";
import type { ProjectEntry } from "@/lib/content";
import { TechPill } from "@/components/ui/TechPill";
import { InteractiveDiagramSection } from "./InteractiveDiagramSection";
import { mdxComponents } from "@/components/mdx/MdxComponents";

interface ProjectCaseStudyViewProps {
  project: ProjectEntry;
}

/**
 * Full-page MDX case study layout with interactive diagram/stepper, metadata, and sticky TOC.
 */
export function ProjectCaseStudyView({ project }: ProjectCaseStudyViewProps) {
  return (
    <main className="mx-auto max-w-[1040px] space-y-8 px-4 py-8 sm:px-6">
      <div className="space-y-4">
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
          <span>Back to Projects</span>
        </Link>

        <header className="space-y-4 border-b border-[var(--border-subtle)] pb-6">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[var(--text-muted)] tabular-nums">
            <span>{project.year}</span>
            <span>·</span>
            <span>{project.categories.join(" / ")}</span>
            <span>·</span>
            <span>{project.readingTimeMinutes} min read</span>
            {project.nda ? (
              <span className="inline-flex items-center gap-1 rounded border border-[var(--accent)]/30 bg-[var(--accent-soft)] px-2 py-0.5 text-[11px] text-[var(--accent)]">
                <Lock className="h-3 w-3" strokeWidth={1.5} />
                <span>Confidential / Sanitized</span>
              </span>
            ) : null}
          </div>

          <h1 className="text-[28px] font-semibold leading-tight tracking-[-0.025em] text-[var(--text-primary)] sm:text-[34px]">
            {project.title}
          </h1>

          <p className="max-w-[68ch] text-[15px] leading-relaxed text-[var(--text-secondary)]">
            {project.summary}
          </p>

          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((item) => (
              <TechPill key={item} name={item} />
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            {project.links.live ? (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-1.5 rounded-md bg-[var(--text-primary)] px-3.5 text-xs font-medium text-[var(--bg-canvas)] transition-opacity hover:opacity-90"
              >
                <Globe className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>Visit Live Service</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </a>
            ) : null}

            {project.links.repo ? (
              <a
                href={project.links.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
              >
                <FolderGit2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>Source on GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </a>
            ) : null}

            {project.nda ? (
              <Link
                href="/contact?topic=nda-walkthrough"
                className="inline-flex h-9 items-center gap-1.5 rounded-md bg-[var(--text-primary)] px-3.5 text-xs font-medium text-[var(--bg-canvas)] transition-opacity hover:opacity-90"
              >
                <Lock className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>Request Walkthrough →</span>
              </Link>
            ) : null}
          </div>
        </header>
      </div>

      {/* Interactive Diagram or Browser Screenshot */}
      <InteractiveDiagramSection
        visualType={project.visualType}
        shortTitle={project.shortTitle}
        image={project.image}
        liveLabel={project.links.live?.replace(/^https?:\/\//, "")}
        traceSteps={project.traceSteps}
      />

      {/* 2-Column Case Study Reading Grid */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <article className="lg:col-span-8">
          <MDXContent code={project.mdx} components={mdxComponents} />
        </article>

        <aside className="lg:col-span-4">
          <div className="sticky top-16 space-y-4">
            {project.headings.length > 0 ? (
              <nav
                aria-label="Table of contents"
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4"
              >
                <div className="mb-3 font-mono text-[11px] tracking-wider text-[var(--text-muted)] uppercase">
                  On This Page
                </div>
                <ul className="space-y-1.5 text-xs">
                  {project.headings.map((heading) => (
                    <li key={heading.id} className={heading.level === 3 ? "pl-3" : undefined}>
                      <a
                        href={`#${heading.id}`}
                        className="block rounded py-0.5 text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
                      >
                        {heading.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ) : null}

            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
              <div className="mb-2.5 font-mono text-[11px] tracking-wider text-[var(--text-muted)] uppercase">
                Key Architecture
              </div>
              <ul className="space-y-1.5 text-xs text-[var(--text-secondary)]">
                {project.highlights.map((highlight) => (
                  <li key={highlight}>• {highlight}</li>
                ))}
              </ul>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
