"use client";

import * as React from "react";
import { Terminal } from "lucide-react";

const LAST_SPLASH_KEY = "codeprnv_last_splash_idx";

const SPLASH_MESSAGES = [
  "Pinging OCI & AWS nodes... praying DNS finished propagating.",
  "Evaluating black coffee reserves before loading TypeScript.",
  "Warming up Kafka consumers (no messages were harmed).",
  "Still recovering from someone saying 'quick 5-minute sync'.",
  "Convincing Nginx that everything behind port 443 is totally fine.",
  "Explaining to my family what a backend developer actually does.",
  "Refusing to render a full-screen carousel. Ever.",
  "Checking whether this is a production bug or just a Monday.",
  "Invalidating cache, because naming things was too hard.",
  "Mentally hiking Sahyadri trails while containers finish booting.",
  "Reading my own commit messages from 2 AM for clues...",
  "Checking if that meeting could have been a 2-line message.",
  "Negotiating TLS handshake... both sides agreed to pretend.",
  "Hydrating myself first, then hydrating React components.",
  "Converting mild panic into readable architecture diagrams.",
  "Waiting for Thane traffic and packet latency to settle down.",
  "Looking for a trailing space inside a load-bearing YAML file.",
  "Suppressing the urge to rewrite everything in Rust again.",
  "Putting on dark mode so the whole thing looks intentional.",
  "Counting browser tabs named localhost (far too many).",
  "Waiting for Docker Desktop to negotiate a treaty with RAM.",
  "Checking if it works on my machine... yes, shipping anyway.",
  "Waking up the portfolio before your coffee gets cold.",
  "Verifying zero hardcoded secrets slipped into production.",
  "Polishing 1px hairline borders to an unreasonable degree.",
] as const;

function pickUniqueMessageIndex(): number {
  const total = SPLASH_MESSAGES.length;
  let lastIndex = -1;
  try {
    const raw = sessionStorage.getItem(LAST_SPLASH_KEY);
    if (raw !== null) {
      const parsed = Number.parseInt(raw, 10);
      if (Number.isInteger(parsed) && parsed >= 0 && parsed < total) {
        lastIndex = parsed;
      }
    }
  } catch {
    // Ignore restricted storage
  }

  let next = Math.floor(Math.random() * total);
  if (total > 1 && next === lastIndex) {
    next = (next + 1 + Math.floor(Math.random() * (total - 1))) % total;
  }

  try {
    sessionStorage.setItem(LAST_SPLASH_KEY, String(next));
  } catch {
    // Ignore restricted storage
  }

  return next;
}

const subscribeReducedMotion = (onStoreChange: () => void) => {
  if (typeof window === "undefined") return () => {};
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", onStoreChange);
  return () => mq.removeEventListener("change", onStoreChange);
};

function notifySplashDone() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("codeprnv:splash-done"));
  }
}

/**
 * GSAP-animated boot curtain displaying a unique rotating technical/dry-wit prompt on page load.
 * Dismisses cleanly via backdrop/Skip/Escape, skips under `prefers-reduced-motion: reduce`, and is `print:hidden`.
 */
export function SplashScreen() {
  const [dismissed, setDismissed] = React.useState(false);
  const prefersReduced = React.useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  );

  const overlayRef = React.useRef<HTMLDivElement>(null);
  const cardRef = React.useRef<HTMLDivElement>(null);
  const lineRef = React.useRef<HTMLParagraphElement>(null);
  const barRef = React.useRef<HTMLDivElement>(null);
  const pctRef = React.useRef<HTMLSpanElement>(null);
  const timelineRef = React.useRef<gsap.core.Timeline | null>(null);
  const gsapRef = React.useRef<typeof import("gsap").gsap | null>(null);
  const closingRef = React.useRef(false);

  const finishImmediately = React.useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;
    timelineRef.current?.kill();

    const gsap = gsapRef.current;
    const overlay = overlayRef.current;
    if (gsap && overlay) {
      gsap.to(overlay, {
        opacity: 0,
        yPercent: -8,
        duration: 0.2,
        ease: "power2.out",
        onComplete: () => {
          setDismissed(true);
          notifySplashDone();
        },
      });
      return;
    }

    setDismissed(true);
    notifySplashDone();
  }, []);

  React.useEffect(() => {
    if (prefersReduced) {
      notifySplashDone();
      return;
    }

    if (lineRef.current) {
      lineRef.current.textContent = SPLASH_MESSAGES[pickUniqueMessageIndex()] ?? SPLASH_MESSAGES[0];
    }

    let cancelled = false;
    let mm: gsap.MatchMedia | null = null;
    const hardTimeout = setTimeout(() => {
      if (!cancelled) {
        setDismissed(true);
        notifySplashDone();
      }
    }, 2800);

    async function runEntrance() {
      const overlay = overlayRef.current;
      const card = cardRef.current;
      const bar = barRef.current;
      if (!overlay || !card || !bar) return;

      const gsapModule = await import("gsap");
      if (cancelled || closingRef.current || !overlayRef.current) return;

      const gsap = gsapModule.gsap ?? gsapModule.default;
      gsapRef.current = gsap;
      mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const counter = { pct: 0 };
        const brandEl = card.querySelector("[data-splash-brand]");
        const lineEl = card.querySelector("[data-splash-line]");

        const tl = gsap.timeline({
          onComplete: () => {
            if (!cancelled) {
              setDismissed(true);
              notifySplashDone();
            }
          },
        });
        timelineRef.current = tl;

        if (brandEl && lineEl) {
          tl.fromTo(
            [brandEl, lineEl],
            { y: 10, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.28, stagger: 0.06, ease: "power3.out" }
          );
        }

        tl.fromTo(
          bar,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.95, ease: "power2.inOut" },
          "-=0.12"
        );

        tl.to(
          counter,
          {
            pct: 100,
            duration: 0.95,
            ease: "power2.inOut",
            onUpdate: () => {
              if (pctRef.current) {
                pctRef.current.textContent = `${Math.round(counter.pct)}%`;
              }
            },
          },
          "<"
        );

        tl.to(card, {
          y: -12,
          opacity: 0,
          duration: 0.22,
          ease: "power2.in",
        });

        tl.to(
          overlay,
          {
            yPercent: -100,
            duration: 0.38,
            ease: "power3.inOut",
          },
          "-=0.06"
        );
      });
    }

    void runEntrance();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === " " || e.key === "Enter") {
        finishImmediately();
      }
    };
    window.addEventListener("keydown", handleKey);

    return () => {
      cancelled = true;
      clearTimeout(hardTimeout);
      window.removeEventListener("keydown", handleKey);
      mm?.revert();
    };
  }, [finishImmediately, prefersReduced]);

  if (dismissed || prefersReduced) return null;

  return (
    <>
      <noscript>
        <style>{`[data-splash-overlay] { display: none !important; }`}</style>
      </noscript>
      <div
        ref={overlayRef}
        data-splash-overlay
        className="motion-reduce:hidden fixed inset-0 z-[70] flex items-center justify-center bg-[var(--bg-canvas)] px-6 select-none print:hidden"
      >
        <button
          type="button"
          tabIndex={-1}
          aria-label="Skip intro"
          onClick={finishImmediately}
          className="absolute inset-0 cursor-pointer bg-transparent focus:outline-none"
        />

        <div
          ref={cardRef}
          className="relative z-10 w-full max-w-[480px] rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-[0_24px_64px_rgba(0,0,0,0.45)]"
        >
          <div
            data-splash-brand
            className="mb-3 flex items-center justify-between gap-2 font-mono text-xs"
          >
            <div className="flex items-center gap-2 text-[var(--text-primary)]">
              <Terminal
                aria-hidden="true"
                className="h-3.5 w-3.5 text-[var(--accent)]"
                strokeWidth={1.5}
              />
              <span className="font-medium">codeprnv.org</span>
              <span className="text-[var(--text-muted)]">/ init</span>
            </div>

            <button
              type="button"
              onClick={finishImmediately}
              className="rounded border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2 py-0.5 text-[11px] text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              Skip
            </button>
          </div>

          <p
            ref={lineRef}
            data-splash-line
            role="status"
            aria-live="polite"
            className="min-h-[2.75rem] font-mono text-[13px] leading-relaxed text-[var(--text-primary)]"
          >
            {"\u00A0"}
          </p>

          <div className="mt-4 flex items-center gap-3">
            <div className="h-[2px] flex-1 overflow-hidden rounded-full bg-[var(--border-subtle)]">
              <div
                ref={barRef}
                data-splash-bar
                className="h-full w-full origin-left bg-[var(--accent)]"
                style={{ transform: "scaleX(0)" }}
              />
            </div>
            <span
              ref={pctRef}
              className="w-9 text-right font-mono text-[11px] text-[var(--text-muted)] tabular-nums"
            >
              0%
            </span>
          </div>
        </div>
      </div>
    </>
  );
}
