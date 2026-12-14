import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Server, Terminal } from "lucide-react";
import { PhotoContactSheet } from "@/components/sections/PhotoContactSheet";
import { TechPill } from "@/components/ui/TechPill";
import { getSiteConfig } from "@/lib/content";

export const metadata: Metadata = {
  title: "About — Pranav Pradhan",
  description:
    "Background, engineering principles, development environment, self-hosted infrastructure, and photography from Thane / Mumbai.",
};

const ENGINEERING_VALUES = [
  "Boring, predictable code over short-lived framework hype.",
  "Structured observability, health telemetry, and audit logging from day one.",
  "If a diagnostic workflow happens three times manually, automate it.",
  "Self-hosting across real Linux VMs is the fastest way to master DNS, proxies, and TLS.",
];

const HOBBIES = [
  "Trekking Sahyadri fort trails and monsoon ridges across Maharashtra.",
  "Mobile photography focused on dusk architectural lines and monsoon macro shots.",
  "Exploring narrative-driven single-player PC games.",
];

export default function AboutPage() {
  const siteConfig = getSiteConfig();

  return (
    <main className="mx-auto max-w-[1040px] px-4 py-10 sm:px-6">
      <header className="mb-8 border-b border-[var(--border-subtle)] pb-6">
        <h1 className="text-2xl font-semibold tracking-tight text-[var(--text-primary)]">About</h1>
        <p className="mt-1.5 max-w-[66ch] text-sm leading-relaxed text-[var(--text-secondary)]">
          Backend-leaning full-stack developer, enterprise automation builder, and hands-on
          self-hosting practitioner.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Prose narrative & values */}
        <div className="space-y-9 lg:col-span-7">
          <section>
            <h2 className="mb-3 text-lg font-semibold tracking-tight text-[var(--text-primary)]">
              Background
            </h2>
            <div className="max-w-[68ch] space-y-3.5 text-sm leading-relaxed text-[var(--text-secondary)]">
              <p>
                I&apos;m {siteConfig.owner.name}, a developer based in {siteConfig.owner.location}.
                I focus on building distributed backend systems, automating operational workflows,
                and running production services on infrastructure I configure myself.
              </p>
              <p>
                By day, I work at Tata Consultancy Services (TCS) as an L2 Application Support
                Associate supporting global maritime / container shipping logistics operations
                across Microsoft Dynamics 365 CRM, internal shipping tools, and SAP modules (TM, SD,
                FICO, MM). I also build Known Error Database (KEDB) incident-triage agents using
                Microsoft Copilot Studio and Microsoft 365 Agent Builder.
              </p>
              <p>
                Outside enterprise operations, I design multi-service architectures with TypeScript,
                Node.js, Python, and Confluent Kafka—deploying them across Oracle Cloud
                Infrastructure (OCI) and AWS EC2 with Docker Compose, Nginx, and Cloudflare.
              </p>
            </div>
          </section>

          <section>
            <h2 className="mb-3 text-lg font-semibold tracking-tight text-[var(--text-primary)]">
              Engineering Values
            </h2>
            <ul className="max-w-[68ch] space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
              {ENGINEERING_VALUES.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="mb-3 text-lg font-semibold tracking-tight text-[var(--text-primary)]">
              Beyond the Code
            </h2>
            <ul className="max-w-[68ch] space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
              {HOBBIES.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--text-muted)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Right: Coordinates, Portrait, Dev Env & Self-Hosted Infra */}
        <aside className="space-y-4 lg:col-span-5">
          <section className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
            <h2 className="mb-4 font-mono text-[11px] font-medium tracking-wider text-[var(--text-muted)] uppercase">
              Coordinates &amp; Links
            </h2>

            <div className="mb-4 flex items-center gap-4">
              <Image
                src={siteConfig.owner.portrait.src}
                alt={siteConfig.owner.portrait.alt}
                width={88}
                height={88}
                className="h-[88px] w-[88px] shrink-0 rounded-md border border-[var(--border-subtle)] object-cover"
              />
              <div className="min-w-0 space-y-1">
                <p className="text-sm font-semibold text-[var(--text-primary)]">
                  {siteConfig.owner.name}
                </p>
                <p className="text-xs leading-snug text-[var(--text-secondary)]">
                  {siteConfig.owner.role}
                </p>
                <p className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--text-muted)] tabular-nums">
                  <MapPin className="h-3 w-3 text-[var(--accent)]" strokeWidth={1.5} />
                  <span>
                    {siteConfig.owner.location} · {siteConfig.owner.timezone}
                  </span>
                </p>
              </div>
            </div>

            <div className="space-y-2 border-t border-[var(--border-subtle)] pt-3.5 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[var(--text-muted)]">Email</span>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1 font-mono text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
                >
                  <Mail className="h-3 w-3" strokeWidth={1.5} />
                  <span>{siteConfig.owner.email}</span>
                </Link>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[var(--text-muted)]">GitHub</span>
                <a
                  href={siteConfig.owner.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
                >
                  <span>github.com/codeprnv</span>
                  <ArrowUpRight className="h-3 w-3" strokeWidth={1.5} />
                </a>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[var(--text-muted)]">LinkedIn</span>
                <a
                  href={siteConfig.owner.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
                >
                  <span>linkedin.com/in/codexprnv</span>
                  <ArrowUpRight className="h-3 w-3" strokeWidth={1.5} />
                </a>
              </div>
            </div>
          </section>

          <section className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
            <h2 className="mb-3 flex items-center gap-2 font-mono text-[11px] font-medium tracking-wider text-[var(--text-muted)] uppercase">
              <Terminal className="h-3.5 w-3.5 text-[var(--accent)]" strokeWidth={1.5} />
              <span>Development Environment</span>
            </h2>

            <dl className="space-y-2 text-xs">
              <div className="flex items-center justify-between gap-3">
                <dt className="text-[var(--text-muted)]">Workstation</dt>
                <dd className="font-mono text-[var(--text-primary)]">
                  {siteConfig.environment.os}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-[var(--text-muted)]">Editor</dt>
                <dd className="font-mono text-[var(--text-primary)]">
                  {siteConfig.environment.editor}
                </dd>
              </div>
            </dl>

            <div className="mt-3.5 flex flex-wrap gap-1.5 border-t border-[var(--border-subtle)] pt-3">
              {siteConfig.environment.infra.slice(0, 5).map((item) => (
                <TechPill key={item} name={item} />
              ))}
            </div>
          </section>

          <section className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
            <h2 className="mb-3 flex items-center gap-2 font-mono text-[11px] font-medium tracking-wider text-[var(--text-muted)] uppercase">
              <Server className="h-3.5 w-3.5 text-[var(--accent)]" strokeWidth={1.5} />
              <span>Self-Hosted Infrastructure</span>
            </h2>

            <ul className="space-y-2 text-xs">
              {siteConfig.healthTargets.map((target) => (
                <li key={target.name} className="flex items-center justify-between gap-2">
                  <a
                    href={target.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
                  >
                    <span>{target.name}</span>
                    <ArrowUpRight className="h-3 w-3" strokeWidth={1.5} />
                  </a>
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">
                    {target.role}
                  </span>
                </li>
              ))}
              <li className="flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-2">
                <span className="text-[var(--text-muted)]">Data &amp; Cache</span>
                <span className="font-mono text-[11px] text-[var(--text-secondary)]">
                  Neon PostgreSQL · Upstash Redis
                </span>
              </li>
              <li className="flex items-center justify-between gap-2">
                <span className="text-[var(--text-muted)]">Edge DNS</span>
                <span className="font-mono text-[11px] text-[var(--text-secondary)]">
                  Cloudflare Proxy &amp; SSL
                </span>
              </li>
            </ul>
          </section>
        </aside>
      </div>

      {/* Bottom Photography Strip */}
      <section className="mt-12 border-t border-[var(--border-subtle)] pt-8">
        <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
          <h2 className="text-lg font-semibold tracking-tight text-[var(--text-primary)]">
            Photography Contact Sheet
          </h2>
          <span className="font-mono text-[11px] text-[var(--text-muted)]">
            Hover frames to reveal color
          </span>
        </div>
        <PhotoContactSheet items={siteConfig.photography} />
      </section>
    </main>
  );
}
