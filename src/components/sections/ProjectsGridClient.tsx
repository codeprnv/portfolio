"use client";

import * as React from "react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { parseAsStringEnum, useQueryState } from "nuqs";
import { RotateCcw } from "lucide-react";
import type { ProjectCategoryCount } from "@/lib/content";
import { cn } from "@/lib/utils";
import { ProjectCard, type ProjectSummaryItem } from "./ProjectCard";

const UI_SPRING = { type: "spring" as const, stiffness: 420, damping: 32, mass: 0.8 };
const CATEGORY_VALUES = ["all", "backend", "microservices", "devops", "automation"] as const;

interface ProjectsGridClientProps {
  projects: ProjectSummaryItem[];
  categories: ProjectCategoryCount[];
}

/**
 * URL-synced (`?category=...`) animated project grid with balanced 2x2 + flagship NDA layout.
 */
export function ProjectsGridClient({ projects, categories }: ProjectsGridClientProps) {
  const [category, setCategory] = useQueryState(
    "category",
    parseAsStringEnum([...CATEGORY_VALUES]).withDefault("all")
  );

  const filtered = React.useMemo(() => {
    if (category === "all") return projects;
    return projects.filter((project) => project.categories.includes(category));
  }, [category, projects]);

  const useFlagshipSpan = filtered.length % 2 === 1 && filtered.some((project) => project.nda);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <p aria-live="polite" className="font-mono text-xs text-[var(--text-muted)] tabular-nums">
          Showing {filtered.length} {filtered.length === 1 ? "project" : "projects"}
        </p>

        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-1.5"
        >
          {categories.map((cat) => {
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={active}
                onClick={() => void setCategory(cat.id)}
                className={cn(
                  "relative inline-flex h-8 items-center gap-1.5 rounded-md border px-3 text-xs font-medium transition-colors",
                  active
                    ? "border-transparent text-[var(--bg-canvas)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                )}
              >
                {active ? (
                  <m.span
                    layoutId="filterPill"
                    transition={UI_SPRING}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-md bg-[var(--accent)]"
                  />
                ) : null}
                <span className="relative z-10">{cat.label}</span>
                <span className="relative z-10 font-mono text-[11px] tabular-nums">
                  [{cat.count}]
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-6 py-12 text-center">
          <p className="max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
            No projects match that filter. Either I haven&apos;t built it yet, or it lives in a
            graveyard of weekend repos.
          </p>
          <button
            type="button"
            onClick={() => void setCategory("all")}
            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
          >
            <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>Reset Filter</span>
          </button>
        </div>
      ) : (
        <m.div layout className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <AnimatePresence mode="popLayout" initial={false}>
            {filtered.map((project) => {
              const isFlagship = useFlagshipSpan && project.nda;
              return (
                <m.div
                  key={project.slug}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.18 }}
                  className={cn(isFlagship && "md:col-span-2")}
                >
                  <ProjectCard
                    project={project}
                    layoutVariant={isFlagship ? "flagship" : "standard"}
                  />
                </m.div>
              );
            })}
          </AnimatePresence>
        </m.div>
      )}
    </div>
  );
}
