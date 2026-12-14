import type { ProjectEntry } from "./content";
import type { SiteConfig } from "./schemas";

export type CommandGroup = "Navigation" | "Projects" | "Actions & Links" | "Systems & Easter Eggs";

export type CommandActionKind =
  | "route"
  | "copy-email"
  | "download-resume"
  | "print-resume"
  | "external"
  | "health-check"
  | "tokens"
  | "toggle-theme"
  | "carousel-note";

export interface NavRouteItem {
  id: string;
  label: string;
  href: string;
  segment: string;
  hotkey: string;
  shortcut: [string, string];
}

export interface CommandItem {
  id: string;
  group: CommandGroup;
  label: string;
  subtitle?: string;
  actionKind: CommandActionKind;
  href?: string;
  hotkey?: string;
  shortcut?: string[];
  keywords: string[];
  badge?: string;
}

/**
 * Canonical route definitions shared by TopNav, Hero action chips, and CommandPalette.
 */
export const NAV_ROUTES: NavRouteItem[] = [
  {
    id: "nav-overview",
    label: "Overview",
    href: "/",
    segment: "overview",
    hotkey: "g o",
    shortcut: ["G", "O"],
  },
  {
    id: "nav-projects",
    label: "Projects",
    href: "/projects",
    segment: "projects",
    hotkey: "g p",
    shortcut: ["G", "P"],
  },
  {
    id: "nav-experience",
    label: "Experience",
    href: "/experience",
    segment: "experience",
    hotkey: "g e",
    shortcut: ["G", "E"],
  },
  {
    id: "nav-about",
    label: "About",
    href: "/about",
    segment: "about",
    hotkey: "g a",
    shortcut: ["G", "A"],
  },
  {
    id: "nav-resume",
    label: "Resume",
    href: "/resume",
    segment: "resume",
    hotkey: "g r",
    shortcut: ["G", "R"],
  },
];

/**
 * Generates the unified `⌘K` command registry directly from validated MDX projects and site config.
 */
export function buildCommandRegistry(
  projects: Pick<
    ProjectEntry,
    "slug" | "shortTitle" | "tagline" | "nda" | "stack" | "categories"
  >[],
  config: Pick<SiteConfig, "owner">
): CommandItem[] {
  const navCommands: CommandItem[] = NAV_ROUTES.map((route) => ({
    id: route.id,
    group: "Navigation",
    label: `Go to ${route.label}`,
    actionKind: "route",
    href: route.href,
    hotkey: route.hotkey,
    shortcut: route.shortcut,
    keywords: [route.label.toLowerCase(), route.segment, route.href],
  }));

  const projectCommands: CommandItem[] = projects.map((project) => ({
    id: `project-${project.slug}`,
    group: "Projects",
    label: project.shortTitle,
    subtitle: project.tagline,
    actionKind: "route",
    href: `/projects/${project.slug}`,
    badge: project.nda ? "NDA" : undefined,
    keywords: [
      project.shortTitle.toLowerCase(),
      project.slug,
      ...project.stack.map((item) => item.toLowerCase()),
      ...project.categories,
    ],
  }));

  const actionCommands: CommandItem[] = [
    {
      id: "action-contact",
      group: "Actions & Links",
      label: "Send Message / Request Walkthrough",
      subtitle: "Open contact form (/contact)",
      actionKind: "route",
      href: "/contact",
      hotkey: "g c",
      shortcut: ["G", "C"],
      keywords: ["contact", "message", "email", "nda", "walkthrough", "hire"],
    },
    {
      id: "action-copy-email",
      group: "Actions & Links",
      label: "Copy Email Address",
      subtitle: config.owner.email,
      actionKind: "copy-email",
      keywords: ["email", "contact", "mail", "copy", config.owner.email],
    },
    {
      id: "action-download-resume",
      group: "Actions & Links",
      label: "Download Resume (PDF)",
      subtitle: "Pranav_Pradhan_Resume.pdf",
      actionKind: "download-resume",
      href: "/Pranav_Pradhan_Resume.pdf",
      keywords: ["resume", "pdf", "cv", "download"],
    },
    {
      id: "action-print-resume",
      group: "Actions & Links",
      label: "Print / Save Resume PDF",
      subtitle: "Opens /resume print sheet",
      actionKind: "print-resume",
      href: "/resume",
      keywords: ["print", "resume", "pdf"],
    },
    {
      id: "action-open-github",
      group: "Actions & Links",
      label: "Open GitHub (codeprnv)",
      subtitle: config.owner.github.replace("https://", ""),
      actionKind: "external",
      href: config.owner.github,
      keywords: ["github", "git", "code", "repos"],
    },
    {
      id: "action-open-linkedin",
      group: "Actions & Links",
      label: "Open LinkedIn (codexprnv)",
      subtitle: config.owner.linkedin.replace("https://", ""),
      actionKind: "external",
      href: config.owner.linkedin,
      keywords: ["linkedin", "profile", "social"],
    },
  ];

  const systemCommands: CommandItem[] = [
    {
      id: "sys-health",
      group: "Systems & Easter Eggs",
      label: "View Live Infrastructure Status",
      subtitle: "Probe /api/health endpoints",
      actionKind: "health-check",
      keywords: ["health", "status", "ping", "uptime", "latency", "infra"],
    },
    {
      id: "sys-tokens",
      group: "Systems & Easter Eggs",
      label: "Inspect Design Tokens",
      subtitle: "Color variables, typography & motion curves",
      actionKind: "tokens",
      keywords: ["tokens", "design", "colors", "typography", "css"],
    },
    {
      id: "sys-theme",
      group: "Systems & Easter Eggs",
      label: "Toggle Light / Dark Mode",
      subtitle: "Same opinions, different contrast ratio.",
      actionKind: "toggle-theme",
      keywords: ["theme", "dark", "light", "contrast", "mode"],
    },
    {
      id: "sys-carousel",
      group: "Systems & Easter Eggs",
      label: "Explain why I don't use a carousel",
      subtitle: "Engineering opinion #01",
      actionKind: "carousel-note",
      keywords: ["carousel", "easter egg", "lighthouse", "opinion"],
    },
  ];

  return [...navCommands, ...projectCommands, ...actionCommands, ...systemCommands];
}
