"use client";

import * as React from "react";
import { useCommands } from "./CommandProvider";
import { cn } from "@/lib/utils";

const emptySubscribe = () => () => {};

function formatIstTime() {
  try {
    return `${new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    }).format(new Date())} IST`;
  } catch {
    return "UTC+5:30";
  }
}

function getIsMacSnapshot() {
  if (typeof navigator === "undefined") return true;
  return /mac|iphone|ipad|ipod/i.test(navigator.platform || navigator.userAgent);
}

/**
 * Sticky 28px bottom status bar showing live `/api/health`, IST clock, active G-chord, and theme toggle.
 */
export function StatusBar() {
  const { activeChord, health, healthLoading, probeHealth, setCmdOpen } = useCommands();
  const isMac = React.useSyncExternalStore(emptySubscribe, getIsMacSnapshot, () => true);

  const [istClock, setIstClock] = React.useState<string>("");

  React.useEffect(() => {
    const tick = () => setIstClock(formatIstTime());
    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, []);

  const isDegraded = !healthLoading && health?.overall === "degraded";
  const statusLabel = healthLoading
    ? "Checking nodes…"
    : isDegraded
      ? "External nodes unreachable"
      : "All systems operational";

  return (
    <footer className="sticky bottom-0 z-30 h-7 border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)]/90 font-mono text-[11px] text-[var(--text-muted)] backdrop-blur-md print:hidden">
      <div className="mx-auto flex h-full max-w-[1040px] items-center justify-between gap-3 px-4 sm:px-6">
        {/* Left: Live /api/health + IST clock */}
        <div className="flex min-w-0 items-center gap-2">
          <button
            type="button"
            onClick={() => void probeHealth(true)}
            title="Probe self-hosted nodes"
            className="inline-flex min-w-0 items-center gap-2 text-left text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
          >
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              {!healthLoading && !isDegraded ? (
                <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--status-ok)] opacity-50" />
              ) : null}
              <span
                className={cn(
                  "relative inline-flex h-2 w-2 rounded-full",
                  healthLoading
                    ? "bg-[var(--text-muted)]"
                    : isDegraded
                      ? "bg-[var(--status-warn)]"
                      : "bg-[var(--status-ok)]"
                )}
              />
            </span>
            <span className="truncate">{statusLabel}</span>
          </button>
          <span className="hidden shrink-0 sm:inline">· Thane / Mumbai, IN</span>
          {istClock ? (
            <span className="hidden shrink-0 tabular-nums sm:inline">· {istClock}</span>
          ) : null}
        </div>

        {/* Right: Command palette hint */}
        <div className="hidden md:flex md:items-center">
          {activeChord ? (
            <span className="text-[var(--accent)]">g → awaiting key (o / p / e / a / r / c)</span>
          ) : (
            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              className="transition-colors hover:text-[var(--text-primary)]"
            >
              Press {isMac ? "⌘K" : "Ctrl K"} for command palette
            </button>
          )}
        </div>
      </div>
    </footer>
  );
}
