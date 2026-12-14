import * as React from "react";
import { TechIcon } from "./TechIcon";
import { cn } from "@/lib/utils";

interface TechPillProps {
  name: string;
  className?: string;
}

/**
 * Compact monospace technology pill with monochrome-to-brand hover icon.
 */
export function TechPill({ name, className }: TechPillProps) {
  return (
    <span
      className={cn(
        "group inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2 py-0.5 font-mono text-[12px] leading-tight text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]",
        className
      )}
    >
      <TechIcon name={name} size={14} />
      <span>{name}</span>
    </span>
  );
}
