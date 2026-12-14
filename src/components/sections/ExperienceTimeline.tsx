"use client";

import * as React from "react";
import { GraduationCap } from "lucide-react";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { TechPill } from "@/components/ui/TechPill";
import type { ResumeData } from "@/lib/schemas";

interface ExperienceTimelineProps {
  experience: ResumeData["experience"];
  education: ResumeData["education"];
}

/**
 * Vertical systems & career timeline with dynamically imported GSAP ScrollTrigger rail
 * (strictly gated behind `prefers-reduced-motion: no-preference`).
 */
export function ExperienceTimeline({ experience, education }: ExperienceTimelineProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    let cancelled = false;
    let mm: gsap.MatchMedia | null = null;

    async function setupScrollRail() {
      const container = containerRef.current;
      if (!container) return;

      const [gsapModule, scrollTriggerModule] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled || !containerRef.current) return;

      const gsap = gsapModule.gsap ?? gsapModule.default;
      const ScrollTrigger = scrollTriggerModule.ScrollTrigger ?? scrollTriggerModule.default;
      gsap.registerPlugin(ScrollTrigger);

      mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const railFill = containerRef.current?.querySelector("[data-timeline-rail-fill]");
        if (railFill && containerRef.current) {
          gsap.fromTo(
            railFill,
            { scaleY: 0.15, transformOrigin: "top center" },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: {
                trigger: containerRef.current,
                start: "top 72%",
                end: "bottom 75%",
                scrub: 0.4,
              },
            }
          );
        }
      });
    }

    void setupScrollRail();

    return () => {
      cancelled = true;
      mm?.revert();
    };
  }, []);

  return (
    <div ref={containerRef} className="relative pl-7 sm:pl-9">
      {/* Hairline base rail + animated sky-blue progress stroke */}
      <div
        aria-hidden="true"
        className="absolute top-3 bottom-6 left-[9px] w-px bg-[var(--border-subtle)] sm:left-[11px]"
      />
      <div
        data-timeline-rail-fill
        aria-hidden="true"
        className="absolute top-3 bottom-6 left-[9px] w-px bg-[var(--accent)]/60 sm:left-[11px]"
      />

      <div className="space-y-6">
        {experience.map((item, idx) => (
          <div key={`${item.company}-${item.period}`} className="relative">
            {/* Milestone node */}
            <span
              aria-hidden="true"
              className="absolute top-6 -left-7 flex h-5 w-5 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] sm:-left-9"
            >
              <span
                className={
                  idx === 0
                    ? "h-2 w-2 rounded-full bg-[var(--accent)]"
                    : "h-2 w-2 rounded-full border border-[var(--accent)]/70 bg-[var(--bg-canvas)]"
                }
              />
            </span>

            <SpotlightCard className="p-5 sm:p-6">
              <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h2 className="text-base font-semibold tracking-tight text-[var(--text-primary)]">
                    {item.role}
                  </h2>
                  <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                    {item.company} <span className="text-[var(--text-muted)]">·</span>{" "}
                    {item.context}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 sm:shrink-0 sm:justify-end">
                  <span
                    className={
                      idx === 0
                        ? "rounded-full border border-[var(--accent)]/40 bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--text-primary)] tabular-nums"
                        : "rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-secondary)] tabular-nums"
                    }
                  >
                    {item.period}
                  </span>
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">
                    {item.location}
                  </span>
                </div>
              </div>

              <ul className="mb-4 max-w-[70ch] space-y-2 text-[13px] leading-relaxed text-[var(--text-secondary)]">
                {item.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-2">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--text-muted)]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5">
                {item.tags.slice(0, 5).map((tag) => (
                  <TechPill key={tag} name={tag} />
                ))}
              </div>
            </SpotlightCard>
          </div>
        ))}

        {education.map((edu) => (
          <div key={`${edu.degree}-${edu.period}`} className="relative">
            <span
              aria-hidden="true"
              className="absolute top-6 -left-7 flex h-5 w-5 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] sm:-left-9"
            >
              <GraduationCap className="h-3 w-3 text-[var(--text-secondary)]" strokeWidth={1.5} />
            </span>

            <SpotlightCard className="p-5 sm:p-6">
              <div className="mb-2 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h2 className="text-base font-semibold tracking-tight text-[var(--text-primary)]">
                    {edu.degree}
                  </h2>
                  <p className="mt-0.5 text-xs text-[var(--text-secondary)]">{edu.institution}</p>
                </div>

                <span className="inline-flex w-fit rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-secondary)] tabular-nums">
                  {edu.period}
                </span>
              </div>

              {edu.details ? (
                <p className="max-w-[70ch] text-[13px] leading-relaxed text-[var(--text-secondary)]">
                  {edu.details}
                </p>
              ) : null}
            </SpotlightCard>
          </div>
        ))}
      </div>
    </div>
  );
}
