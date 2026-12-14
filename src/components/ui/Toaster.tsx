"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { Toaster as SonnerToaster } from "sonner";

/**
 * Global toast host powered by `sonner`, synced to `next-themes` and styled with workspace tokens.
 */
export function AppToaster() {
  const { resolvedTheme } = useTheme();
  const theme = resolvedTheme === "light" ? "light" : "dark";

  return (
    <SonnerToaster
      theme={theme}
      position="bottom-right"
      visibleToasts={2}
      duration={3200}
      offset={{ bottom: 40, right: 16 }}
      toastOptions={{
        classNames: {
          toast:
            "!border !border-[var(--border-subtle)] !bg-[var(--bg-surface)] !text-[var(--text-primary)] !font-sans !text-xs !shadow-[0_24px_64px_rgba(0,0,0,0.45)]",
          description: "!text-[var(--text-secondary)]",
          actionButton: "!bg-[var(--accent)] !text-[var(--bg-canvas)]",
        },
      }}
    />
  );
}
