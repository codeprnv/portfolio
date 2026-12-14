import * as React from "react";
import { cn } from "@/lib/utils";

interface TechBrandMeta {
  dark: string;
  light: string;
  render: () => React.ReactNode;
}

const TECH_REGISTRY: Record<string, TechBrandMeta> = {
  TypeScript: {
    dark: "#3178C6",
    light: "#235A97",
    render: () => (
      <>
        <rect x="3" y="3" width="18" height="18" rx="2.5" />
        <path d="M7.5 10.5h5M10 10.5v6M14.5 15.2c.4.8 1.1 1.3 2.1 1.3 1.1 0 1.9-.6 1.9-1.5 0-1-.8-1.3-1.9-1.7-1-.3-1.8-.6-1.8-1.5 0-.8.7-1.4 1.7-1.4.8 0 1.4.3 1.8.9" />
      </>
    ),
  },
  "Node.js": {
    dark: "#5FA04E",
    light: "#3C873A",
    render: () => (
      <>
        <polygon points="12 2.5 20.5 7.2 20.5 16.8 12 21.5 3.5 16.8 3.5 7.2 12 2.5" />
        <path d="M9.5 14.5v-5l5 5v-5" />
      </>
    ),
  },
  React: {
    dark: "#61DAFB",
    light: "#087EA4",
    render: () => (
      <>
        <circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" />
        <ellipse cx="12" cy="12" rx="9" ry="3.5" />
        <ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(120 12 12)" />
      </>
    ),
  },
  "Next.js": {
    dark: "#F2F3F5",
    light: "#18181B",
    render: () => (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M9 15.5v-7l8 9M15 8.5v4.5" />
      </>
    ),
  },
  "Express.js": {
    dark: "#E4E7EC",
    light: "#18181B",
    render: () => (
      <>
        <path d="M4 9h6M4 12h5M4 15h6M13.5 9l6 6M19.5 9l-6 6" />
      </>
    ),
  },
  Fastify: {
    dark: "#F2F3F5",
    light: "#18181B",
    render: () => (
      <>
        <path d="M13 3L5 14h6l-1 7 9-11h-6l0-7z" />
      </>
    ),
  },
  Kafka: {
    dark: "#E2E8F0",
    light: "#231F20",
    render: () => (
      <>
        <circle cx="7.5" cy="12" r="2.2" />
        <circle cx="16.5" cy="6" r="2" />
        <circle cx="16.5" cy="12" r="2" />
        <circle cx="16.5" cy="18" r="2" />
        <path d="M9.4 10.8l5.3-3.6M9.7 12h4.8M9.4 13.2l5.3 3.6" />
      </>
    ),
  },
  Docker: {
    dark: "#2496ED",
    light: "#0B6EBD",
    render: () => (
      <>
        <rect x="4" y="10" width="3" height="3" />
        <rect x="7" y="10" width="3" height="3" />
        <rect x="10" y="10" width="3" height="3" />
        <rect x="7" y="7" width="3" height="3" />
        <rect x="10" y="7" width="3" height="3" />
        <path d="M2.5 14h17c-.6 3.5-3.4 6-8.2 6-5.2 0-8.2-2.5-8.8-6z" />
      </>
    ),
  },
  PostgreSQL: {
    dark: "#60A5FA",
    light: "#336791",
    render: () => (
      <>
        <ellipse cx="12" cy="6.5" rx="7" ry="3" />
        <path d="M5 6.5v11c0 1.66 3.13 3 7 3s7-1.34 7-3v-11" />
        <path d="M5 12c0 1.66 3.13 3 7 3s7-1.34 7-3" />
      </>
    ),
  },
  Redis: {
    dark: "#FF4438",
    light: "#C92A22",
    render: () => (
      <>
        <polygon points="12 3.5 20.5 8 12 12.5 3.5 8 12 3.5" />
        <polyline points="3.5 12 12 16.5 20.5 12" />
        <polyline points="3.5 16 12 20.5 20.5 16" />
      </>
    ),
  },
  MongoDB: {
    dark: "#47A248",
    light: "#2F7B30",
    render: () => (
      <>
        <path d="M12 3c3.5 3.8 5 7 5 10.5 0 3-2 5.3-5 6.5-3-1.2-5-3.5-5-6.5C7 10 8.5 6.8 12 3z" />
        <path d="M12 11v10" />
      </>
    ),
  },
  "AWS EC2": {
    dark: "#FF9900",
    light: "#C76B00",
    render: () => (
      <>
        <rect x="5.5" y="5.5" width="13" height="13" rx="2" />
        <path d="M9 2.5v3M15 2.5v3M9 18.5v3M15 18.5v3M2.5 9h3M2.5 15h3M18.5 9h3M18.5 15h3" />
      </>
    ),
  },
  OCI: {
    dark: "#F87171",
    light: "#C74634",
    render: () => (
      <>
        <rect x="3" y="7" width="18" height="10" rx="5" />
        <circle cx="8" cy="12" r="1.4" fill="currentColor" stroke="none" />
        <circle cx="16" cy="12" r="1.4" fill="currentColor" stroke="none" />
      </>
    ),
  },
  Cloudflare: {
    dark: "#F38020",
    light: "#C95B00",
    render: () => (
      <>
        <path d="M6.5 18h11a3.8 3.8 0 0 0 .8-7.5A5.3 5.3 0 0 0 7.6 8.6 4 4 0 0 0 6.5 18z" />
      </>
    ),
  },
  Nginx: {
    dark: "#00C853",
    light: "#008738",
    render: () => (
      <>
        <polygon points="12 2.5 20.5 7.2 20.5 16.8 12 21.5 3.5 16.8 3.5 7.2 12 2.5" />
        <path d="M9 15.5v-7l6 7v-7" />
      </>
    ),
  },
  Python: {
    dark: "#FACC15",
    light: "#3776AB",
    render: () => (
      <>
        <path d="M12 3h3a3 3 0 0 1 3 3v3H9a3 3 0 0 0-3 3v3H5a2.5 2.5 0 0 1-2.5-2.5V9A3 3 0 0 1 5.5 6H12V3z" />
        <path d="M12 21H9a3 3 0 0 1-3-3v-3h9a3 3 0 0 0 3-3V9h1a2.5 2.5 0 0 1 2.5 2.5V15a3 3 0 0 1-3 3H12v3z" />
      </>
    ),
  },
  "Core Java": {
    dark: "#FB923C",
    light: "#C2410C",
    render: () => (
      <>
        <path d="M6 10h10v4a5 5 0 0 1-10 0v-4z" />
        <path d="M16 11h2a2 2 0 0 1 0 4h-2M5 19h12M9 4c0 1.5 1.5 1.5 1.5 3M13 4c0 1.5 1.5 1.5 1.5 3" />
      </>
    ),
  },
  Prisma: {
    dark: "#38BDF8",
    light: "#0C344B",
    render: () => (
      <>
        <polygon points="12 3 20 17.5 10.5 21 4 16 12 3" />
        <path d="M12 3l-1.5 18" />
      </>
    ),
  },
  "Nx Monorepo": {
    dark: "#60A5FA",
    light: "#143055",
    render: () => (
      <>
        <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
        <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" />
        <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
        <path d="M14 14l6 6M20 14l-6 6" />
      </>
    ),
  },
  OpenAPI: {
    dark: "#85EA2D",
    light: "#3D7A08",
    render: () => (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M9.5 8.5c-1.2.4-1.5 1.3-1.5 2.2v.5c0 .6-.5.8-1 .8.5 0 1 .2 1 .8v.5c0 .9.3 1.8 1.5 2.2M14.5 8.5c1.2.4 1.5 1.3 1.5 2.2v.5c0 .6.5.8 1 .8-.5 0-1 .2-1 .8v.5c0 .9-.3 1.8-1.5 2.2" />
      </>
    ),
  },
  Linux: {
    dark: "#FACC15",
    light: "#9A6700",
    render: () => (
      <>
        <rect x="3" y="4" width="18" height="16" rx="2.5" />
        <path d="M7.5 10l2.5 2-2.5 2M12 14h4.5" />
      </>
    ),
  },
  "Copilot Studio": {
    dark: "#38BDF8",
    light: "#0369A1",
    render: () => (
      <>
        <rect x="4" y="6" width="16" height="12" rx="4" />
        <circle cx="9.5" cy="12" r="1.3" fill="currentColor" stroke="none" />
        <circle cx="14.5" cy="12" r="1.3" fill="currentColor" stroke="none" />
      </>
    ),
  },
  "M365 Agent Builder": {
    dark: "#60A5FA",
    light: "#0078D4",
    render: () => (
      <>
        <polygon points="12 3 20 7.5 20 16.5 12 21 4 16.5 4 7.5 12 3" />
        <circle cx="12" cy="12" r="2.5" />
      </>
    ),
  },
  "Dynamics 365 CRM": {
    dark: "#818CF8",
    light: "#3730A3",
    render: () => (
      <>
        <path d="M6 4l10 5v11L6 15V4z" />
        <path d="M16 9l3 2v7l-3 2" />
      </>
    ),
  },
  "SAP (TM/SD/FICO/MM)": {
    dark: "#38BDF8",
    light: "#008FD3",
    render: () => (
      <>
        <path d="M3.5 6.5h17L15 17.5H3.5v-11z" />
        <path d="M8 12h4.5" />
      </>
    ),
  },
  ITIL: {
    dark: "#A78BFA",
    light: "#6D28D9",
    render: () => (
      <>
        <circle cx="12" cy="12" r="8" />
        <path d="M12 7v5l3.5 2" />
      </>
    ),
  },
};

interface TechIconProps {
  name: string;
  size?: number;
  className?: string;
}

/**
 * Pure-vector monochrome-to-brand icon (theme-aware CSS vars, zero `<text>` elements).
 */
export function TechIcon({ name, size = 14, className }: TechIconProps) {
  const entry = TECH_REGISTRY[name];
  const style = entry
    ? ({
        "--brand-dark": entry.dark,
        "--brand-light": entry.light,
      } as React.CSSProperties)
    : undefined;

  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={style}
      className={cn("tech-icon shrink-0", className)}
    >
      {entry ? (
        entry.render()
      ) : (
        <>
          <rect x="4" y="4" width="16" height="16" rx="3" />
          <circle cx="12" cy="12" r="2.5" />
        </>
      )}
    </svg>
  );
}
