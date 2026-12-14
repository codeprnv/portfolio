"use client";

import * as React from "react";
import { Lock } from "lucide-react";
import { cn } from "@/lib/utils";
import { DIAGRAM_SPECS, type DiagramVariant } from "./diagram-data";
import { useDiagramPulse } from "./useDiagramPulse";

interface ArchitectureDiagramProps {
  variant: DiagramVariant;
  mode?: "preview" | "interactive";
  isHovered?: boolean;
  highlightedNodeIds?: string[];
  className?: string;
}

function edgeStroke(tone: "accent" | "ok" | "warn" | undefined) {
  switch (tone) {
    case "ok":
      return "var(--status-ok)";
    case "warn":
      return "var(--status-warn)";
    default:
      return "var(--accent)";
  }
}

/**
 * Declarative GSAP-animated SVG topology renderer.
 * Uses `mode="preview"` inside linked cards (no nested buttons) and `mode="interactive"`
 * on detail/modal views for keyboard-accessible node inspection.
 */
export function ArchitectureDiagram({
  variant,
  mode = "preview",
  isHovered = false,
  highlightedNodeIds = [],
  className,
}: ArchitectureDiagramProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const spec = DIAGRAM_SPECS[variant];
  const [selectedNodeId, setSelectedNodeId] = React.useState<string | null>(
    spec.nodes.find((n) => n.highlight)?.id ?? spec.nodes[0]?.id ?? null
  );

  useDiagramPulse(containerRef, variant, isHovered);

  const activeNode = spec.nodes.find((n) => n.id === selectedNodeId) ?? spec.nodes[0];
  const isInteractive = mode === "interactive";

  return (
    <div className={cn("space-y-2", className)}>
      <div
        ref={containerRef}
        className={cn(
          "dot-grid relative w-full overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)]",
          isInteractive ? "h-44 sm:h-48" : "h-36"
        )}
      >
        {variant === "diagram-nda" ? (
          <div
            data-nda-scanline
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-transparent via-[var(--accent-soft)] to-transparent opacity-0"
          />
        ) : null}

        <svg
          viewBox="0 0 420 140"
          role={isInteractive ? "group" : "img"}
          aria-label={spec.ariaLabel}
          className="h-full w-full"
        >
          {/* Base structural edges */}
          {spec.edges.map((edge) => (
            <path
              key={edge.id}
              d={edge.d}
              fill="none"
              stroke="var(--border-subtle)"
              strokeWidth={1.5}
              strokeLinecap="round"
            />
          ))}

          {/* GSAP-animated pulse traces */}
          {spec.edges.map((edge) => (
            <path
              key={`${edge.id}-pulse`}
              data-pulse-edge
              d={edge.d}
              fill="none"
              stroke={edgeStroke(edge.tone)}
              strokeWidth={1.75}
              strokeLinecap="round"
              strokeDasharray="6 24"
              strokeDashoffset={0}
            />
          ))}

          {/* System nodes */}
          {spec.nodes.map((node) => {
            const isHighlighted =
              highlightedNodeIds.includes(node.id) ||
              (isInteractive && selectedNodeId === node.id) ||
              (!isInteractive && Boolean(node.highlight) && isHovered);

            const interactiveProps = isInteractive
              ? {
                  role: "button" as const,
                  tabIndex: 0,
                  "aria-pressed": selectedNodeId === node.id,
                  "aria-description": node.note,
                  onClick: () => setSelectedNodeId(node.id),
                  onKeyDown: (e: React.KeyboardEvent<SVGGElement>) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedNodeId(node.id);
                    }
                  },
                  style: { cursor: "pointer" },
                }
              : {};

            return (
              <g key={node.id} {...interactiveProps}>
                <rect
                  x={node.x}
                  y={node.y}
                  width={node.width}
                  height={node.height}
                  rx={6}
                  fill="var(--bg-surface)"
                  stroke={isHighlighted ? "var(--accent)" : "var(--border-subtle)"}
                  strokeWidth={isHighlighted ? 1.6 : 1.2}
                />
                <text
                  x={node.x + node.width / 2}
                  y={node.sublabel ? node.y + node.height / 2 - 3 : node.y + node.height / 2 + 3.5}
                  textAnchor="middle"
                  fill="var(--text-primary)"
                  fontSize="10.5"
                  fontFamily="var(--font-geist-mono), monospace"
                  fontWeight={600}
                >
                  {node.label}
                </text>
                {node.sublabel ? (
                  <text
                    x={node.x + node.width / 2}
                    y={node.y + node.height / 2 + 11}
                    textAnchor="middle"
                    fill="var(--text-secondary)"
                    fontSize="8.5"
                    fontFamily="var(--font-geist-mono), monospace"
                  >
                    {node.sublabel}
                  </text>
                ) : null}
              </g>
            );
          })}
        </svg>

        <span className="pointer-events-none absolute right-2 bottom-1.5 inline-flex items-center gap-1 rounded bg-[var(--bg-surface)]/90 px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
          {variant === "diagram-nda" ? (
            <Lock
              aria-hidden="true"
              className="h-2.5 w-2.5 text-[var(--accent)]"
              strokeWidth={1.5}
            />
          ) : null}
          <span>{spec.footerTag}</span>
        </span>
      </div>

      {isInteractive && activeNode ? (
        <div className="flex items-start gap-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-xs">
          <span className="shrink-0 font-mono text-[var(--accent)]">{activeNode.label}:</span>
          <span className="text-[var(--text-secondary)]">{activeNode.note}</span>
        </div>
      ) : null}
    </div>
  );
}
