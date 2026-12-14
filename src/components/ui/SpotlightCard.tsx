"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
}

/**
 * Surface card with 60fps rAF-throttled CSS pointer spotlight (mouse-only, zero React re-renders).
 */
export function SpotlightCard({
  children,
  className,
  onPointerMove,
  ...props
}: SpotlightCardProps) {
  const cardRef = React.useRef<HTMLDivElement>(null);
  const rafRef = React.useRef<number | null>(null);
  const coordsRef = React.useRef({ x: 0, y: 0 });

  React.useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(e);
    if (e.pointerType !== "mouse") return;

    const el = cardRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    coordsRef.current.x = e.clientX - rect.left;
    coordsRef.current.y = e.clientY - rect.top;

    if (rafRef.current === null) {
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = null;
        if (!cardRef.current) return;
        cardRef.current.style.setProperty("--mouse-x", `${coordsRef.current.x}px`);
        cardRef.current.style.setProperty("--mouse-y", `${coordsRef.current.y}px`);
      });
    }
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      className={cn(
        "group relative overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-[var(--card-highlight)] transition-colors duration-200 hover:border-[var(--border-strong)]",
        className
      )}
      {...props}
    >
      <div
        aria-hidden="true"
        className="spotlight-sheen pointer-events-none absolute -inset-px rounded-lg"
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
