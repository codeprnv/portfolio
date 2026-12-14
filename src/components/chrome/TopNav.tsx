"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import * as m from "motion/react-m";
import { useTheme } from "next-themes";
import { Menu, Moon, Search, Sun, Terminal, X } from "lucide-react";
import { toast } from "sonner";
import { NAV_ROUTES } from "@/lib/commands";
import { cn } from "@/lib/utils";
import { useCommands } from "./CommandProvider";
import { Kbd } from "@/components/ui/Kbd";

const UI_SPRING = { type: "spring" as const, stiffness: 420, damping: 32, mass: 0.8 };
const emptySubscribe = () => () => {};

function getIsMacSnapshot() {
  if (typeof navigator === "undefined") return true;
  return /mac|iphone|ipad|ipod/i.test(navigator.platform || navigator.userAgent);
}

/**
 * Sticky 44px top utility bar with dynamic clickable breadcrumbs, Framer Motion tab underline,
 * OS-aware `⌘K` search trigger, and an accessible Radix mobile drawer.
 */
export function TopNav() {
  const pathname = usePathname();
  const { setCmdOpen, siteConfig } = useCommands();
  const { resolvedTheme, setTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const mounted = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const isMac = React.useSyncExternalStore(emptySubscribe, getIsMacSnapshot, () => true);
  const isLight = mounted && resolvedTheme === "light";

  const segments = React.useMemo(() => {
    const raw = pathname.split("/").filter(Boolean);
    return raw.length > 0 ? raw : ["overview"];
  }, [pathname]);

  const isRouteActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-40 h-11 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/85 backdrop-blur-md print:hidden">
      <div className="mx-auto flex h-full max-w-[1040px] items-center justify-between gap-3 px-4 sm:px-6">
        {/* Left: Consistent brand icon + clickable breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-2 font-mono text-xs">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2 text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
          >
            <Terminal
              aria-hidden="true"
              className="h-4 w-4 text-[var(--accent)]"
              strokeWidth={1.5}
            />
            <span className="font-medium tracking-tight">{siteConfig.domain}</span>
          </Link>

          {segments.map((segment, index) => {
            const isLast = index === segments.length - 1;
            const href =
              segment === "overview" ? "/" : `/${segments.slice(0, index + 1).join("/")}`;

            return (
              <React.Fragment key={`${segment}-${index}`}>
                <span className="text-[var(--text-muted)]" aria-hidden="true">
                  /
                </span>
                {isLast ? (
                  <span aria-current="page" className="truncate text-[var(--text-secondary)]">
                    {segment}
                  </span>
                ) : (
                  <Link
                    href={href}
                    className="truncate text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                  >
                    {segment}
                  </Link>
                )}
              </React.Fragment>
            );
          })}
        </nav>

        {/* Center: Desktop route tabs */}
        <nav aria-label="Primary navigation" className="hidden h-full items-center gap-1 md:flex">
          {NAV_ROUTES.map((item) => {
            const active = isRouteActive(item.href);
            return (
              <Link
                key={item.id}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative flex h-full items-center px-3 text-[13px] font-medium transition-colors",
                  active
                    ? "text-[var(--text-primary)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                )}
              >
                <span>{item.label}</span>
                {active ? (
                  <m.span
                    layoutId="activeNavTab"
                    transition={UI_SPRING}
                    aria-hidden="true"
                    className="absolute inset-x-2 bottom-0 h-[2px] rounded-full bg-[var(--accent)]"
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>

        {/* Right: Search pill + Theme Toggle + Mobile Drawer trigger */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setCmdOpen(true)}
            className="inline-flex h-8 min-w-[44px] items-center justify-center gap-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            <Search aria-hidden="true" className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />
            <span className="hidden sm:inline">
              Search<span aria-hidden="true">…</span>
            </span>
            <span className="sr-only">
              <span className="sm:hidden">Search</span> command palette
            </span>
            <Kbd aria-hidden="true" className="hidden sm:inline-flex">
              {isMac ? "⌘K" : "Ctrl K"}
            </Kbd>
          </button>

          <button
            type="button"
            onClick={() => {
              const next = isLight ? "dark" : "light";
              setTheme(next);
              toast.success("Switch lighting. Same opinions, different contrast ratio.");
            }}
            aria-label="Toggle light or dark theme"
            title="Switch lighting. Same opinions, different contrast ratio."
            className="inline-flex h-8 w-9 items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            {mounted ? (
              isLight ? (
                <Moon aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
              ) : (
                <Sun aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
              )
            ) : (
              <span className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <Dialog.Root open={mobileOpen} onOpenChange={setMobileOpen}>
            <Dialog.Trigger asChild>
              <button
                type="button"
                aria-label="Open navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-md text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)] md:hidden"
              >
                <Menu className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </Dialog.Trigger>

            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm md:hidden" />
              <Dialog.Content className="fixed inset-x-0 bottom-0 z-50 rounded-t-xl border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 pb-8 text-[var(--text-primary)] shadow-[0_24px_64px_rgba(0,0,0,0.65)] md:hidden">
                <div className="mb-3 flex items-center justify-between">
                  <Dialog.Title className="font-mono text-xs text-[var(--text-secondary)]">
                    Navigation
                  </Dialog.Title>
                  <Dialog.Close asChild>
                    <button
                      type="button"
                      aria-label="Close navigation menu"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-md text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
                    >
                      <X className="h-4 w-4" strokeWidth={1.5} />
                    </button>
                  </Dialog.Close>
                </div>

                <Dialog.Description className="sr-only">
                  Primary portfolio navigation links.
                </Dialog.Description>

                <div className="flex flex-col gap-1">
                  {NAV_ROUTES.map((item) => {
                    const active = isRouteActive(item.href);
                    return (
                      <Link
                        key={item.id}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "flex min-h-[44px] items-center justify-between rounded-md px-3 text-sm font-medium transition-colors",
                          active
                            ? "border border-[var(--accent)]/30 bg-[var(--accent-soft)] text-[var(--text-primary)]"
                            : "text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
                        )}
                      >
                        <span>{item.label}</span>
                        <div className="flex items-center gap-1">
                          {item.shortcut.map((key) => (
                            <Kbd key={key}>{key}</Kbd>
                          ))}
                        </div>
                      </Link>
                    );
                  })}

                  <Link
                    href="/contact"
                    onClick={() => setMobileOpen(false)}
                    aria-current={pathname === "/contact" ? "page" : undefined}
                    className={cn(
                      "mt-1 flex min-h-[44px] items-center justify-between rounded-md border border-[var(--border-subtle)] px-3 text-sm font-medium transition-colors",
                      pathname === "/contact"
                        ? "border-[var(--accent)]/30 bg-[var(--accent-soft)] text-[var(--text-primary)]"
                        : "bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--border-strong)]"
                    )}
                  >
                    <span>Send Message</span>
                    <div className="flex items-center gap-1">
                      <Kbd>G</Kbd>
                      <Kbd>C</Kbd>
                    </div>
                  </Link>
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
