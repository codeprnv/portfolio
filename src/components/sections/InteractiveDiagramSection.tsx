"use client";

import * as React from "react";
import Image from "next/image";
import { ArchitectureDiagram } from "@/components/diagrams/ArchitectureDiagram";
import { BrowserFrame } from "@/components/ui/BrowserFrame";
import { cn } from "@/lib/utils";
import type { ProjectVisualType, TraceStep } from "@/lib/schemas";

interface InteractiveDiagramSectionProps {
  visualType: ProjectVisualType;
  shortTitle: string;
  image?: string;
  liveLabel?: string;
  traceSteps?: TraceStep[];
}

/**
 * Interactive visual showcase combining `ArchitectureDiagram` (or `BrowserFrame`)
 * with an optional multi-step request/triage trace stepper.
 */
export function InteractiveDiagramSection({
  visualType,
  shortTitle,
  image,
  liveLabel,
  traceSteps = [],
}: InteractiveDiagramSectionProps) {
  const [activeStepIdx, setActiveStepIdx] = React.useState(0);
  const activeStep = traceSteps[activeStepIdx];

  return (
    <div className="space-y-4">
      {visualType === "screenshot" && image ? (
        <BrowserFrame label={liveLabel ?? shortTitle}>
          <Image
            src={image}
            alt={`${shortTitle} preview`}
            width={1280}
            height={720}
            className="aspect-video w-full object-cover"
          />
        </BrowserFrame>
      ) : (
        <ArchitectureDiagram
          variant={visualType === "screenshot" ? "diagram-aegis" : visualType}
          mode="interactive"
          highlightedNodeIds={activeStep?.highlightNodeIds ?? []}
        />
      )}

      {traceSteps.length > 0 && activeStep ? (
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[11px] tracking-wider text-[var(--text-muted)] uppercase">
              Execution Trace
            </span>
            <div role="group" aria-label="Execution trace steps" className="flex flex-wrap gap-1.5">
              {traceSteps.map((step, index) => {
                const active = index === activeStepIdx;
                return (
                  <button
                    key={step.step}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setActiveStepIdx(index)}
                    className={cn(
                      "rounded-md border px-2.5 py-1 font-mono text-[11px] transition-colors tabular-nums",
                      active
                        ? "border-[var(--accent)]/40 bg-[var(--accent-soft)] text-[var(--text-primary)]"
                        : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                    )}
                  >
                    {step.step}. {step.title}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-1">
            <div className="font-mono text-xs text-[var(--accent)]">{activeStep.actor}</div>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {activeStep.detail}
            </p>
          </div>
        </div>
      ) : null}
    </div>
  );
}
