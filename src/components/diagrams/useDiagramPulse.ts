"use client";

import * as React from "react";
import type { DiagramVariant } from "./diagram-data";

/**
 * Dynamically imports GSAP to animate SVG pulse traces & NDA scanline sweep
 * strictly under `(prefers-reduced-motion: no-preference)`.
 */
export function useDiagramPulse(
  containerRef: React.RefObject<HTMLDivElement | null>,
  variant: DiagramVariant,
  isHovered: boolean
) {
  const timelineRef = React.useRef<gsap.core.Timeline | null>(null);
  const scanTweenRef = React.useRef<gsap.core.Tween | null>(null);

  React.useEffect(() => {
    let cancelled = false;
    let mm: gsap.MatchMedia | null = null;

    async function setup() {
      const container = containerRef.current;
      if (!container) return;

      const gsapModule = await import("gsap");
      if (cancelled || !containerRef.current) return;

      const gsap = gsapModule.gsap ?? gsapModule.default;
      mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const edges = containerRef.current?.querySelectorAll("[data-pulse-edge]");
        if (edges && edges.length > 0) {
          const tl = gsap.timeline({ repeat: -1 });
          tl.to(edges, {
            strokeDashoffset: -30,
            duration: 2.6,
            ease: "none",
            stagger: { each: 0.12, from: "start" },
          });
          timelineRef.current = tl;
        }

        if (variant === "diagram-nda") {
          const scanline = containerRef.current?.querySelector("[data-nda-scanline]");
          if (scanline) {
            scanTweenRef.current = gsap.fromTo(
              scanline,
              { yPercent: -120, opacity: 0.9 },
              {
                yPercent: 340,
                duration: 1.35,
                ease: "power1.inOut",
                repeat: -1,
                paused: true,
              }
            );
          }
        }
      });
    }

    void setup();

    return () => {
      cancelled = true;
      timelineRef.current = null;
      scanTweenRef.current = null;
      mm?.revert();
    };
  }, [containerRef, variant]);

  React.useEffect(() => {
    if (timelineRef.current) {
      timelineRef.current.timeScale(isHovered ? 2.2 : 1);
    }
    if (scanTweenRef.current) {
      if (isHovered) {
        scanTweenRef.current.play();
      } else {
        scanTweenRef.current.pause(0);
      }
    }
  }, [isHovered]);
}
