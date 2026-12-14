"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Lock } from "lucide-react";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { TechPill } from "@/components/ui/TechPill";
import { BrowserFrame } from "@/components/ui/BrowserFrame";
import { ArchitectureDiagram } from "@/components/diagrams/ArchitectureDiagram";
import { cn } from "@/lib/utils";
import type { ProjectCategory, ProjectVisualType } from "@/lib/schemas";

export interface ProjectSummaryItem {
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
}

interface ProjectCardProps {
  project: ProjectSummaryItem;
  layoutVariant?: "standard" | "flagship";
}

function stripProtocol(url: string) {
  return url.replace(/^https?:\/\//, "");
}

/**
 * Project index card with stretched `<Link>` body and isolated z-30 footer links (no nested `<a>` tags).
 */
export function ProjectCard({ project, layoutVariant = "standard" }: ProjectCardProps) {
  const [hovered, setHovered] = React.useState(false);
  const isFlagship = layoutVariant === "flagship";

  const visualSlot =
    project.visualType === "screenshot" && project.image ? (
      <BrowserFrame label={project.links.live ? stripProtocol(project.links.live) : project.slug}>
        <Image
          src={project.image}
          alt={`${project.shortTitle} interface preview`}
          width={1280}
          height={720}
          className="h-36 w-full object-cover"
        />
      </BrowserFrame>
    ) : (
      <ArchitectureDiagram
        variant={project.visualType === "screenshot" ? "diagram-aegis" : project.visualType}
        mode="preview"
        isHovered={hovered}
      />
    );

  return (
    <SpotlightCard
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={cn(
        "h-full p-5 focus-within:ring-2 focus-within:ring-[var(--accent)]",
        isFlagship && "md:col-span-2"
      )}
    >
      <div className="flex h-full flex-col justify-between gap-4">
        {/* Interactive body covered by stretched Link */}
        <div
          className={cn(
            "relative flex-1",
            isFlagship ? "grid grid-cols-1 gap-5 md:grid-cols-12 md:items-center" : "space-y-3"
          )}
        >
          <Link
            href={`/projects/${project.slug}`}
            aria-label={`Inspect ${project.title}`}
            className="absolute inset-0 z-20 rounded-md focus:outline-none"
          />

          <div className={cn("space-y-3", isFlagship && "md:col-span-7")}>
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-[17px] font-semibold tracking-[-0.015em] text-[var(--text-primary)]">
                    {project.title}
                  </h2>
                  {project.nda ? (
                    <span className="inline-flex items-center gap-1 rounded-md border border-[var(--accent)]/30 bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-[11px] text-[var(--accent)]">
                      <Lock className="h-3 w-3" strokeWidth={1.5} />
                      <span>NDA</span>
                    </span>
                  ) : null}
                </div>
                <div className="font-mono text-[11.5px] text-[var(--text-muted)] tabular-nums">
                  {project.year} · {project.highlights.join(" · ")}
                </div>
              </div>

              <ArrowUpRight
                className="h-4 w-4 shrink-0 text-[var(--text-secondary)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]"
                strokeWidth={1.5}
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {project.stack.slice(0, 5).map((item) => (
                <TechPill key={item} name={item} />
              ))}
            </div>

            <p className="line-clamp-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              {project.summary}
            </p>
          </div>

          <div className={cn(isFlagship && "md:col-span-5")}>{visualSlot}</div>
        </div>

        {/* Isolated action footer (outside stretched Link) */}
        <div className="relative z-30 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3 font-mono text-xs">
          <div className="flex flex-wrap items-center gap-3">
            {project.links.live ? (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[var(--accent)] hover:underline"
              >
                <span>{stripProtocol(project.links.live)}</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </a>
            ) : null}

            {project.links.repo ? (
              <a
                href={project.links.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
              >
                <span>{stripProtocol(project.links.repo)}</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </a>
            ) : null}

            {project.nda ? (
              <Link
                href="/contact?topic=nda-walkthrough"
                className="inline-flex items-center gap-1.5 text-[var(--accent)] hover:underline"
              >
                <Lock className="h-3 w-3" strokeWidth={1.5} />
                <span>Private / Request Walkthrough →</span>
              </Link>
            ) : null}
          </div>

          <Link
            href={`/projects/${project.slug}`}
            className="text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
          >
            Inspect →
          </Link>
        </div>
      </div>
    </SpotlightCard>
  );
}
