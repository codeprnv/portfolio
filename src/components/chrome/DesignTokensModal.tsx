"use client";

import * as React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { useTheme } from "next-themes";
import { Palette, X } from "lucide-react";
import { useCommands } from "./CommandProvider";

const UI_EASE = [0.22, 1, 0.36, 1] as const;

const TOKEN_SWATCHES = [
  { token: "--bg-canvas", label: "Canvas", dark: "#0D0E10", light: "#FAFAFA" },
  { token: "--bg-surface", label: "Surface", dark: "#16181C", light: "#FFFFFF" },
  { token: "--bg-hover", label: "Hover", dark: "#1E2128", light: "#F4F4F5" },
  { token: "--border-subtle", label: "Border Subtle", dark: "#272A31", light: "#E4E4E7" },
  { token: "--text-primary", label: "Primary Ink", dark: "#F2F3F5", light: "#18181B" },
  { token: "--text-secondary", label: "Secondary Ink", dark: "#9BA1AE", light: "#52525B" },
  { token: "--text-muted", label: "Muted Ink (AA)", dark: "#848C9C", light: "#5B616E" },
  { token: "--accent", label: "Accent", dark: "#38BDF8", light: "#0369A1" },
  { token: "--status-ok", label: "Operational", dark: "#4ADE80", light: "#16A34A" },
  { token: "--status-warn", label: "Degraded", dark: "#FBBF24", light: "#D97706" },
];

/**
 * Inspectable design token drawer triggered from `⌘K -> Inspect Design Tokens`.
 */
export function DesignTokensModal() {
  const { tokensOpen, setTokensOpen } = useCommands();
  const { resolvedTheme } = useTheme();
  const isLight = resolvedTheme === "light";

  return (
    <Dialog.Root open={tokensOpen} onOpenChange={setTokensOpen}>
      <AnimatePresence>
        {tokensOpen ? (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild>
              <m.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.14 }}
                onPointerDown={(e) => {
                  e.preventDefault();
                  setTokensOpen(false);
                }}
                className="pointer-events-auto fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
              />
            </Dialog.Overlay>

            <Dialog.Content asChild>
              <div className="pointer-events-auto fixed top-1/2 left-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 focus:outline-none focus-visible:outline-none">
                <m.div
                  initial={{ opacity: 0, scale: 0.96, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 8 }}
                  transition={{ duration: 0.16, ease: UI_EASE }}
                  className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 text-[var(--text-primary)] shadow-[0_24px_64px_rgba(0,0,0,0.65)]"
                >
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <Palette className="h-4 w-4 text-[var(--accent)]" strokeWidth={1.5} />
                      <Dialog.Title className="font-mono text-sm font-semibold">
                        Design Tokens · {isLight ? "Light" : "Dark"}
                      </Dialog.Title>
                    </div>
                    <Dialog.Close asChild>
                      <button
                        type="button"
                        aria-label="Close design tokens"
                        className="rounded-md p-1.5 text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
                      >
                        <X className="h-4 w-4" strokeWidth={1.5} />
                      </button>
                    </Dialog.Close>
                  </div>

                  <Dialog.Description className="mb-4 text-xs text-[var(--text-secondary)]">
                    Active CSS custom properties, typography pairs, and motion curves powering
                    codeprnv.org.
                  </Dialog.Description>

                  <div className="mb-4 grid grid-cols-2 gap-2">
                    {TOKEN_SWATCHES.map((swatch) => {
                      const hex = isLight ? swatch.light : swatch.dark;
                      return (
                        <div
                          key={swatch.token}
                          className="flex items-center gap-2.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2"
                        >
                          <span
                            aria-hidden="true"
                            className="h-6 w-6 shrink-0 rounded border border-[var(--border-strong)]"
                            style={{ backgroundColor: `var(${swatch.token})` }}
                          />
                          <div className="min-w-0">
                            <div className="truncate text-[11px] font-medium text-[var(--text-primary)]">
                              {swatch.label}
                            </div>
                            <div className="truncate font-mono text-[10px] text-[var(--text-muted)]">
                              {hex}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="space-y-1 border-t border-[var(--border-subtle)] pt-3 font-mono text-[11px] text-[var(--text-secondary)]">
                    <div>Fonts: Geist Sans · Geist Mono (tabular-nums)</div>
                    <div>Spring: stiffness 420 · damping 32 · mass 0.8</div>
                    <div>Ease: cubic-bezier(0.22, 1, 0.36, 1)</div>
                    <div>Reduced Motion: MotionConfig + GSAP matchMedia</div>
                  </div>
                </m.div>
              </div>
            </Dialog.Content>
          </Dialog.Portal>
        ) : null}
      </AnimatePresence>
    </Dialog.Root>
  );
}
