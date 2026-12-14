"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { tinykeys } from "tinykeys";
import { toast } from "sonner";
import type { CommandItem } from "@/lib/commands";
import type { SiteConfig } from "@/lib/schemas";
import type { HealthPayload } from "@/app/api/health/route";

interface CommandContextValue {
  commands: CommandItem[];
  siteConfig: SiteConfig;
  cmdOpen: boolean;
  setCmdOpen: React.Dispatch<React.SetStateAction<boolean>>;
  tokensOpen: boolean;
  setTokensOpen: React.Dispatch<React.SetStateAction<boolean>>;
  activeChord: string | null;
  copiedEmail: boolean;
  health: HealthPayload | null;
  healthLoading: boolean;
  copyEmail: () => Promise<void>;
  probeHealth: (notify?: boolean) => Promise<void>;
  executeCommand: (item: CommandItem) => void;
}

const CommandContext = React.createContext<CommandContextValue | null>(null);

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false;
  return Boolean(
    target.closest('input, textarea, select, [contenteditable="true"], [contenteditable=""]')
  );
}

function isInsideDialog(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false;
  return (
    Boolean(target.closest('[role="dialog"]')) || Boolean(document.querySelector('[role="dialog"]'))
  );
}

interface CommandProviderProps {
  commands: CommandItem[];
  siteConfig: SiteConfig;
  children: React.ReactNode;
}

/**
 * Coordinates global hotkeys (`⌘K`, `/`, `G`-chords via `tinykeys`), clipboard actions,
 * live `/api/health` state, and command-palette execution.
 */
export function CommandProvider({ commands, siteConfig, children }: CommandProviderProps) {
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();

  const [cmdOpen, setCmdOpen] = React.useState(false);
  const [tokensOpen, setTokensOpen] = React.useState(false);
  const [activeChord, setActiveChord] = React.useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = React.useState(false);
  const [health, setHealth] = React.useState<HealthPayload | null>(null);
  const [healthLoading, setHealthLoading] = React.useState(true);

  const chordTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const copyTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearChord = React.useCallback(() => {
    if (chordTimerRef.current) {
      clearTimeout(chordTimerRef.current);
      chordTimerRef.current = null;
    }
    setActiveChord(null);
  }, []);

  React.useEffect(() => {
    return () => {
      if (chordTimerRef.current) clearTimeout(chordTimerRef.current);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const copyEmail = React.useCallback(async () => {
    const email = siteConfig.owner.email;
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard unavailable");
      }
      await navigator.clipboard.writeText(email);
      setCopiedEmail(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopiedEmail(false), 2000);
      toast.success("Email copied. Response time: faster than your last Jira ticket.");
    } catch {
      toast.error(`Clipboard blocked — reach out at ${email}`);
    }
  }, [siteConfig.owner.email]);

  const probeHealth = React.useCallback(async (notify = false) => {
    const runProbe = async (): Promise<HealthPayload> => {
      const response = await fetch("/api/health", { cache: "no-store" });
      if (!response.ok) {
        throw new Error(`Health check failed (${response.status})`);
      }
      const data = (await response.json()) as HealthPayload;
      setHealth(data);
      return data;
    };

    if (notify) {
      toast.promise(runProbe(), {
        loading: "Probing self-hosted nodes…",
        success: (data) => {
          const summary = data.services
            .map((s) => `${s.name}: ${s.ok ? `${s.latencyMs ?? "?"}ms` : "down"}`)
            .join(" · ");
          return data.overall === "operational"
            ? `All systems operational (${summary})`
            : `Degraded status (${summary})`;
        },
        error: "Could not reach /api/health endpoint.",
      });
      return;
    }

    try {
      await runProbe();
    } catch {
      setHealth({
        overall: "degraded",
        checkedAt: new Date().toISOString(),
        services: [],
      });
    } finally {
      setHealthLoading(false);
    }
  }, []);

  // Initial background probe for StatusBar
  React.useEffect(() => {
    const controller = new AbortController();
    fetch("/api/health", { signal: controller.signal })
      .then(async (res) => {
        if (!res.ok) throw new Error("Health probe error");
        return (await res.json()) as HealthPayload;
      })
      .then((data) => {
        setHealth(data);
      })
      .catch((err) => {
        if (err instanceof Error && err.name === "AbortError") return;
        setHealth({
          overall: "degraded",
          checkedAt: new Date().toISOString(),
          services: [],
        });
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setHealthLoading(false);
        }
      });

    return () => controller.abort();
  }, []);

  const executeCommand = React.useCallback(
    (item: CommandItem) => {
      switch (item.actionKind) {
        case "route":
          if (item.href) router.push(item.href);
          break;
        case "copy-email":
          void copyEmail();
          break;
        case "download-resume":
          if (item.href) {
            const link = document.createElement("a");
            link.href = item.href;
            link.download = "Pranav_Pradhan_Resume.pdf";
            link.click();
          }
          break;
        case "print-resume":
          router.push("/resume");
          toast.info("Opening printable resume sheet…");
          setTimeout(() => {
            window.print();
          }, 350);
          break;
        case "external":
          if (item.href) {
            window.open(item.href, "_blank", "noopener,noreferrer");
          }
          break;
        case "health-check":
          void probeHealth(true);
          break;
        case "tokens":
          setTokensOpen(true);
          break;
        case "toggle-theme": {
          const next = resolvedTheme === "light" ? "dark" : "light";
          setTheme(next);
          toast.success("Switch lighting. Same opinions, different contrast ratio.");
          break;
        }
        case "carousel-note":
          toast("Because nobody clicks slide 2, and my Lighthouse score deserves respect.");
          break;
      }
    },
    [copyEmail, probeHealth, resolvedTheme, router, setTheme]
  );

  // Global tinykeys shortcuts ($mod+k, /, and G-chords)
  React.useEffect(() => {
    const chordRoutes: Record<string, (event: KeyboardEvent) => void> = {};

    for (const item of commands) {
      if (item.actionKind === "route" && item.hotkey && item.href) {
        const targetHref = item.href;
        chordRoutes[item.hotkey] = (event: KeyboardEvent) => {
          if (isEditableTarget(event.target) || isInsideDialog(event.target)) return;
          event.preventDefault();
          clearChord();
          router.push(targetHref);
        };
      }
    }

    const handleChordIndicator = (event: KeyboardEvent) => {
      if (
        event.isComposing ||
        event.repeat ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        isEditableTarget(event.target) ||
        isInsideDialog(event.target)
      ) {
        return;
      }

      if (event.key.toLowerCase() === "g") {
        setActiveChord("g");
        if (chordTimerRef.current) clearTimeout(chordTimerRef.current);
        chordTimerRef.current = setTimeout(() => {
          setActiveChord(null);
        }, 800);
      }
    };

    window.addEventListener("keydown", handleChordIndicator);

    const unsubscribe = tinykeys(
      window,
      {
        "$mod+k": (event) => {
          event.preventDefault();
          clearChord();
          setTokensOpen(false);
          setCmdOpen((prev) => !prev);
        },
        "/": (event) => {
          if (isEditableTarget(event.target) || isInsideDialog(event.target)) return;
          event.preventDefault();
          clearChord();
          setCmdOpen(true);
        },
        ...chordRoutes,
      },
      {
        timeout: 800,
        ignore: (event) => event.isComposing,
      }
    );

    return () => {
      window.removeEventListener("keydown", handleChordIndicator);
      unsubscribe();
    };
  }, [clearChord, commands, router]);

  const value = React.useMemo<CommandContextValue>(
    () => ({
      commands,
      siteConfig,
      cmdOpen,
      setCmdOpen,
      tokensOpen,
      setTokensOpen,
      activeChord,
      copiedEmail,
      health,
      healthLoading,
      copyEmail,
      probeHealth,
      executeCommand,
    }),
    [
      activeChord,
      cmdOpen,
      commands,
      copiedEmail,
      copyEmail,
      executeCommand,
      health,
      healthLoading,
      probeHealth,
      siteConfig,
      tokensOpen,
    ]
  );

  return <CommandContext.Provider value={value}>{children}</CommandContext.Provider>;
}

export function useCommands() {
  const ctx = React.useContext(CommandContext);
  if (!ctx) {
    throw new Error("useCommands must be used within a CommandProvider.");
  }
  return ctx;
}
