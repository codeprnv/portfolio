"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { TechPill } from "@/components/ui/TechPill";
import { ArchitectureDiagram } from "@/components/diagrams/ArchitectureDiagram";
import type { DiagramVariant } from "@/components/diagrams/diagram-data";

interface FeaturedProjectCardProps {
  slug: string;
  title: string;
  summary: string;
  stack: string[];
  highlights: string[];
  visualType: DiagramVariant;
}

/**
 * Accessible featured system card with stretched `<Link>` overlay and hover GSAP pulse acceleration.
 */
export function FeaturedProjectCard({
  slug,
  title,
  summary,
  stack,
  highlights,
  visualType,
}: FeaturedProjectCardProps) {
  const [hovered, setHovered] = React.useState(false);

  return (
    <SpotlightCard
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="p-5 focus-within:ring-2 focus-within:ring-[var(--accent)]"
    >
      <Link
        href={`/projects/${slug}`}
        aria-label={`Inspect ${title}`}
        className="absolute inset-0 z-20 rounded-lg focus:outline-none"
      />

      <div className="flex h-full flex-col justify-between gap-4">
        <div className="space-y-3">
          <div className="flex items-start justify-between gap-3">
            <h2 className="text-[17px] font-semibold tracking-[-0.015em] text-[var(--text-primary)]">
              {title}
            </h2>
            <ArrowUpRight
              className="h-4 w-4 shrink-0 text-[var(--text-secondary)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]"
              strokeWidth={1.5}
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {stack.slice(0, 5).map((item) => (
              <TechPill key={item} name={item} />
            ))}
          </div>

          <p className="line-clamp-2 text-sm leading-relaxed text-[var(--text-secondary)]">
            {summary}
          </p>

          <ArchitectureDiagram variant={visualType} mode="preview" isHovered={hovered} />
        </div>

        <p className="font-mono text-[11.5px] text-[var(--text-muted)]">{highlights.join(" · ")}</p>
      </div>
    </SpotlightCard>
  );
}
