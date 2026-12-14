import * as React from "react";
import type { Metadata } from "next";
import { getAllProjects, getProjectCategoriesWithCounts } from "@/lib/content";
import { ProjectsGridClient } from "@/components/sections/ProjectsGridClient";
import type { ProjectSummaryItem } from "@/components/sections/ProjectCard";

export const metadata: Metadata = {
  title: "Projects — Pranav Pradhan",
  description:
    "Distributed microservices, self-hosted cloud infrastructure, and enterprise workflow automation case studies.",
};

export default function ProjectsPage() {
  const rawProjects = getAllProjects();
  const categories = getProjectCategoriesWithCounts();

  const projects: ProjectSummaryItem[] = rawProjects.map((project) => ({
    slug: project.slug,
    title: project.title,
    shortTitle: project.shortTitle,
    year: project.year,
    summary: project.summary,
    categories: project.categories,
    stack: project.stack,
    highlights: project.highlights,
    visualType: project.visualType,
    image: project.image,
    nda: project.nda,
    links: project.links,
  }));

  return (
    <main className="mx-auto max-w-[1040px] space-y-6 px-4 py-8 sm:px-6">
      <header className="space-y-1.5">
        <h1 className="text-[26px] font-semibold tracking-[-0.025em] text-[var(--text-primary)]">
          Projects
        </h1>
        <p className="max-w-2xl text-[15px] leading-relaxed text-[var(--text-secondary)]">
          Production microservices, self-hosted container stacks, and sanitized enterprise
          automation workflows.
        </p>
      </header>

      <React.Suspense
        fallback={
          <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8 font-mono text-xs text-[var(--text-muted)]">
            Loading projects…
          </div>
        }
      >
        <ProjectsGridClient projects={projects} categories={categories} />
      </React.Suspense>
    </main>
  );
}
