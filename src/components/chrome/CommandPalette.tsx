"use client";

import * as React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Command } from "cmdk";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { useTheme } from "next-themes";
import {
  Activity,
  Copy,
  Download,
  ExternalLink,
  FileText,
  FolderGit2,
  Lock,
  Mail,
  Moon,
  Palette,
  Printer,
  Search,
  Sun,
  Terminal,
} from "lucide-react";
import { useCommands } from "./CommandProvider";
import { Kbd } from "@/components/ui/Kbd";
import type { CommandGroup, CommandItem } from "@/lib/commands";

const UI_SPRING = { type: "spring" as const, stiffness: 420, damping: 32, mass: 0.8 };
const UI_EASE = [0.22, 1, 0.36, 1] as const;

const GROUP_ORDER: CommandGroup[] = [
  "Navigation",
  "Projects",
  "Actions & Links",
  "Systems & Easter Eggs",
];

function getCommandIcon(item: CommandItem, isDark: boolean) {
  switch (item.actionKind) {
    case "route":
      if (item.id === "action-contact") {
        return <Mail className="h-[18px] w-[18px] shrink-0" strokeWidth={1.5} />;
      }
      if (item.group === "Projects") {
        return item.badge === "NDA" ? (
          <Lock className="h-[18px] w-[18px] shrink-0" strokeWidth={1.5} />
        ) : (
          <FolderGit2 className="h-[18px] w-[18px] shrink-0" strokeWidth={1.5} />
        );
      }
      return <Terminal className="h-[18px] w-[18px] shrink-0" strokeWidth={1.5} />;
    case "copy-email":
      return <Copy className="h-[18px] w-[18px] shrink-0" strokeWidth={1.5} />;
    case "download-resume":
      return <Download className="h-[18px] w-[18px] shrink-0" strokeWidth={1.5} />;
    case "print-resume":
      return <Printer className="h-[18px] w-[18px] shrink-0" strokeWidth={1.5} />;
    case "external":
      return <ExternalLink className="h-[18px] w-[18px] shrink-0" strokeWidth={1.5} />;
    case "health-check":
      return <Activity className="h-[18px] w-[18px] shrink-0" strokeWidth={1.5} />;
    case "tokens":
      return <Palette className="h-[18px] w-[18px] shrink-0" strokeWidth={1.5} />;
    case "toggle-theme":
      return isDark ? (
        <Sun className="h-[18px] w-[18px] shrink-0" strokeWidth={1.5} />
      ) : (
        <Moon className="h-[18px] w-[18px] shrink-0" strokeWidth={1.5} />
      );
    case "carousel-note":
      return <FileText className="h-[18px] w-[18px] shrink-0" strokeWidth={1.5} />;
  }
}

/**
 * Accessible global `⌘K` command palette powered by `cmdk` + Radix Dialog + Motion.
 */
export function CommandPalette() {
  const { commands, cmdOpen, setCmdOpen, executeCommand } = useCommands();
  const { resolvedTheme } = useTheme();
  const [search, setSearch] = React.useState("");
  const [selectedValue, setSelectedValue] = React.useState<string>(commands[0]?.id ?? "");

  const isDark = resolvedTheme !== "light";

  const groupedCommands = React.useMemo(() => {
    return GROUP_ORDER.map((group) => ({
      group,
      items: commands.filter((item) => item.group === group),
    })).filter((entry) => entry.items.length > 0);
  }, [commands]);

  const handleOpenChange = (nextOpen: boolean) => {
    setCmdOpen(nextOpen);
    if (!nextOpen) {
      setSearch("");
      setSelectedValue(commands[0]?.id ?? "");
    }
  };

  return (
    <Dialog.Root open={cmdOpen} onOpenChange={handleOpenChange}>
      <AnimatePresence>
        {cmdOpen ? (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild>
              <m.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.14 }}
                onPointerDown={(e) => {
                  e.preventDefault();
                  handleOpenChange(false);
                }}
                className="pointer-events-auto fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
              />
            </Dialog.Overlay>

            <Dialog.Content asChild>
              <m.div
                initial={{ opacity: 0, scale: 0.96, y: -8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: -8 }}
                transition={{ duration: 0.16, ease: UI_EASE }}
                className="pointer-events-auto fixed inset-x-0 top-[12vh] z-50 mx-auto w-[calc(100%-2rem)] max-w-[540px] overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-[0_24px_64px_rgba(0,0,0,0.65)] focus:outline-none focus-visible:outline-none"
              >
                <Dialog.Title className="sr-only">Command Palette</Dialog.Title>
                <Dialog.Description className="sr-only">
                  Search routes, project case studies, actions, and system tools.
                </Dialog.Description>

                <Command
                  label="Command Palette"
                  value={selectedValue}
                  onValueChange={setSelectedValue}
                  loop
                  className="flex flex-col"
                >
                  <div className="flex h-12 items-center gap-3 border-b border-[var(--border-subtle)] px-4">
                    <Search
                      className="h-4 w-4 shrink-0 text-[var(--text-muted)]"
                      strokeWidth={1.5}
                    />
                    <Command.Input
                      value={search}
                      onValueChange={setSearch}
                      placeholder="Jump to a project, copy email, or judge my stack..."
                      autoFocus
                      className="h-full flex-1 border-0 bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none focus:outline-none focus-visible:outline-none"
                    />
                    <Kbd>ESC</Kbd>
                  </div>

                  <Command.List className="max-h-[340px] overflow-y-auto p-2">
                    <Command.Empty className="px-4 py-10 text-center text-xs leading-relaxed text-[var(--text-secondary)]">
                      No results for{" "}
                      <span className="font-mono text-[var(--accent)]">&ldquo;{search}&rdquo;</span>
                      . Either I haven&apos;t built it yet, or it lives in a graveyard of weekend
                      repos.
                    </Command.Empty>

                    {groupedCommands.map(({ group, items }) => (
                      <Command.Group
                        key={group}
                        heading={group}
                        className="mb-2 last:mb-0 [&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-[var(--text-muted)]"
                      >
                        {items.map((item) => {
                          const isSelected = selectedValue === item.id;
                          return (
                            <Command.Item
                              key={item.id}
                              value={item.id}
                              keywords={[item.label, item.subtitle ?? "", ...item.keywords]}
                              onSelect={() => {
                                setCmdOpen(false);
                                setSearch("");
                                executeCommand(item);
                              }}
                              className="relative flex cursor-pointer items-center justify-between gap-3 rounded-md px-2.5 py-2 text-xs text-[var(--text-secondary)] outline-none select-none data-[selected=true]:text-[var(--text-primary)]"
                            >
                              {isSelected ? (
                                <m.span
                                  layoutId="cmdHighlight"
                                  transition={UI_SPRING}
                                  aria-hidden="true"
                                  className="absolute inset-0 rounded-md border border-[var(--accent)]/30 bg-[var(--accent-soft)]"
                                />
                              ) : null}

                              <div className="relative z-10 flex min-w-0 items-center gap-2.5">
                                <span
                                  className={
                                    isSelected
                                      ? "text-[var(--accent)]"
                                      : "text-[var(--text-secondary)]"
                                  }
                                >
                                  {getCommandIcon(item, isDark)}
                                </span>
                                <div className="min-w-0">
                                  <div className="flex items-center gap-2 truncate font-medium text-[var(--text-primary)]">
                                    <span className="truncate">{item.label}</span>
                                    {item.badge ? (
                                      <span className="rounded border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-1.5 py-0.5 font-mono text-[10px] leading-none text-[var(--accent)]">
                                        {item.badge}
                                      </span>
                                    ) : null}
                                  </div>
                                  {item.subtitle ? (
                                    <div className="truncate text-[11px] text-[var(--text-muted)]">
                                      {item.subtitle}
                                    </div>
                                  ) : null}
                                </div>
                              </div>

                              {item.shortcut ? (
                                <div className="relative z-10 flex shrink-0 items-center gap-1">
                                  {item.shortcut.map((key) => (
                                    <Kbd key={key}>{key}</Kbd>
                                  ))}
                                </div>
                              ) : null}
                            </Command.Item>
                          );
                        })}
                      </Command.Group>
                    ))}
                  </Command.List>

                  <div className="flex items-center justify-between border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-2 font-mono text-[11px] text-[var(--text-muted)]">
                    <span>↑↓ navigate · ↵ execute · esc close</span>
                    <span className="tabular-nums">{commands.length} commands</span>
                  </div>
                </Command>
              </m.div>
            </Dialog.Content>
          </Dialog.Portal>
        ) : null}
      </AnimatePresence>
    </Dialog.Root>
  );
}
