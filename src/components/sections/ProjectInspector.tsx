"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import * as m from "motion/react-m";
import { ArrowUpRight, FolderGit2, Globe, Lock, X } from "lucide-react";
import { TechPill } from "@/components/ui/TechPill";
import { InteractiveDiagramSection } from "./InteractiveDiagramSection";
import type { ProjectCategory, ProjectVisualType, TraceStep } from "@/lib/schemas";

const UI_EASE = [0.22, 1, 0.36, 1] as const;

export interface InspectorProjectData {
  slug: string;
  title: string;
  shortTitle: string;
  year: string;
  summary: string;
  categories: ProjectCategory[];
  stack: string[];
  highlights: string[];
  visualType: ProjectVisualType;
  image?: string;
  nda: boolean;
  links: {
    live?: string;
    repo?: string;
  };
  traceSteps?: TraceStep[];
}

interface ProjectInspectorProps {
  project: InspectorProjectData;
}

/**
 * Intercepted project inspector dialog (`@modal/(.)projects/[slug]`) powered by Radix Dialog.
 * "Open Full Page" performs a hard anchor navigation so Next.js exits interception cleanly.
 */
export function ProjectInspector({ project }: ProjectInspectorProps) {
  const router = useRouter();

  const handleClose = React.useCallback(() => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push("/projects");
    }
  }, [router]);

  return (
    <Dialog.Root
      open={true}
      onOpenChange={(open) => {
        if (!open) handleClose();
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay asChild>
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.14 }}
            onPointerDown={(e) => {
              e.preventDefault();
              handleClose();
            }}
            className="pointer-events-auto fixed inset-0 z-50 bg-black/65 backdrop-blur-sm"
          />
        </Dialog.Overlay>

        <Dialog.Content asChild>
          <div className="pointer-events-auto fixed top-1/2 left-1/2 z-50 w-[calc(100%-2rem)] max-w-[680px] -translate-x-1/2 -translate-y-1/2 focus:outline-none focus-visible:outline-none">
            <m.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.18, ease: UI_EASE }}
              className="max-h-[88vh] w-full overflow-y-auto rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 text-[var(--text-primary)] shadow-[0_24px_64px_rgba(0,0,0,0.65)]"
            >
              <div className="mb-4 flex items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[var(--text-muted)] tabular-nums">
                    <span>{project.year}</span>
                    <span>·</span>
                    <span>{project.categories.join(" / ")}</span>
                    {project.nda ? (
                      <span className="inline-flex items-center gap-1 rounded border border-[var(--accent)]/30 bg-[var(--accent-soft)] px-1.5 py-0.5 text-[10px] text-[var(--accent)]">
                        <Lock className="h-2.5 w-2.5" strokeWidth={1.5} />
                        <span>NDA</span>
                      </span>
                    ) : null}
                  </div>
                  <Dialog.Title className="text-lg font-semibold tracking-tight text-[var(--text-primary)]">
                    {project.title}
                  </Dialog.Title>
                </div>

                <Dialog.Close asChild>
                  <button
                    type="button"
                    aria-label="Close project inspector"
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
                  >
                    <X className="h-4 w-4" strokeWidth={1.5} />
                  </button>
                </Dialog.Close>
              </div>

              <Dialog.Description className="mb-5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {project.summary}
              </Dialog.Description>

              <div className="mb-5">
                <InteractiveDiagramSection
                  visualType={project.visualType}
                  shortTitle={project.shortTitle}
                  image={project.image}
                  liveLabel={project.links.live?.replace(/^https?:\/\//, "")}
                  traceSteps={project.traceSteps}
                />
              </div>

              <div className="mb-5 space-y-2">
                <div className="font-mono text-[11px] tracking-wider text-[var(--text-muted)] uppercase">
                  Key Highlights
                </div>
                <ul className="space-y-1.5 text-xs text-[var(--text-secondary)]">
                  {project.highlights.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>

              <div className="mb-6 flex flex-wrap gap-1.5">
                {project.stack.map((item) => (
                  <TechPill key={item} name={item} />
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-[var(--border-subtle)] pt-4">
                <div className="flex flex-wrap items-center gap-2">
                  {project.links.live ? (
                    <a
                      href={project.links.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
                    >
                      <Globe className="h-3.5 w-3.5 text-[var(--accent)]" strokeWidth={1.5} />
                      <span>Live</span>
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </a>
                  ) : null}

                  {project.links.repo ? (
                    <a
                      href={project.links.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
                    >
                      <FolderGit2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                      <span>GitHub</span>
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </a>
                  ) : null}

                  {project.nda ? (
                    <Link
                      href="/contact?topic=nda-walkthrough"
                      className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[var(--accent)]/40 bg-[var(--accent-soft)] px-3 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]"
                    >
                      <Lock className="h-3.5 w-3.5 text-[var(--accent)]" strokeWidth={1.5} />
                      <span>Request Walkthrough →</span>
                    </Link>
                  ) : null}
                </div>

                {/* Intentional <a> hard navigation so Next.js bypasses @modal interception */}
                <a
                  href={`/projects/${project.slug}`}
                  className="inline-flex h-8 items-center gap-1.5 rounded-md bg-[var(--text-primary)] px-3.5 text-xs font-medium text-[var(--bg-canvas)] transition-opacity hover:opacity-90"
                >
                  <span>Open Full Page</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </a>
              </div>
            </m.div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
