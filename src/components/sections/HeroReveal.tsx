"use client";

import * as React from "react";

const INTRO_SESSION_KEY = "codeprnv_intro_seen";

interface HeroRevealProps {
  children: React.ReactNode;
}

/**
 * Plays a masked GSAP headline reveal once per browser session when reduced-motion is off.
 * Content remains visible on SSR so LCP never stalls behind `opacity: 0`.
 */
export function HeroReveal({ children }: HeroRevealProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    let cancelled = false;
    let mm: gsap.MatchMedia | null = null;

    try {
      if (sessionStorage.getItem(INTRO_SESSION_KEY) === "1") {
        return;
      }
    } catch {
      return;
    }

    async function animate() {
      const container = containerRef.current;
      if (!container) return;

      const gsapModule = await import("gsap");
      if (cancelled || !containerRef.current) return;

      const gsap = gsapModule.gsap ?? gsapModule.default;
      mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const lines = containerRef.current?.querySelectorAll("[data-hero-line]");
        if (!lines || lines.length === 0) return;

        gsap.from(lines, {
          yPercent: 100,
          duration: 0.55,
          stagger: 0.06,
          ease: "power3.out",
          clearProps: "transform",
        });
      });

      try {
        sessionStorage.setItem(INTRO_SESSION_KEY, "1");
      } catch {
        // Ignore storage quota / privacy mode errors
      }
    }

    void (async () => {
      await new Promise<void>((resolve) => {
        if (!document.querySelector("[data-splash-overlay]")) {
          resolve();
          return;
        }
        const onDone = () => resolve();
        window.addEventListener("codeprnv:splash-done", onDone, { once: true });
        setTimeout(onDone, 2200);
      });
      if (!cancelled) {
        await animate();
      }
    })();

    return () => {
      cancelled = true;
      mm?.revert();
    };
  }, []);

  return <div ref={containerRef}>{children}</div>;
}
