import * as React from "react";
import { cn } from "@/lib/utils";

interface BrowserFrameProps {
  label?: string;
  children: React.ReactNode;
  className?: string;
}

/**
 * Minimal workspace-toned browser chrome framing project UI screenshots.
 */
export function BrowserFrame({ label, children, className }: BrowserFrameProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)]",
        className
      )}
    >
      <div className="flex h-7 items-center gap-1.5 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3">
        <span className="h-2 w-2 rounded-full bg-[var(--border-subtle)]" aria-hidden="true" />
        <span className="h-2 w-2 rounded-full bg-[var(--border-subtle)]" aria-hidden="true" />
        <span className="h-2 w-2 rounded-full bg-[var(--border-subtle)]" aria-hidden="true" />
        {label ? (
          <span className="ml-2 truncate font-mono text-[11px] text-[var(--text-muted)]">
            {label}
          </span>
        ) : null}
      </div>
      <div className="relative overflow-hidden">
        <div className="transition-transform duration-300 ease-out group-hover:scale-[1.03]">
          {children}
        </div>
      </div>
    </div>
  );
}
