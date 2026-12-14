"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronRight, Layers, Lock, Server, Workflow } from "lucide-react";
import { useCommands } from "@/components/chrome/CommandProvider";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { TechIcon } from "@/components/ui/TechIcon";
import { cn } from "@/lib/utils";
import type { SiteConfig } from "@/lib/schemas";

const OVERVIEW_STACK = [
  "TypeScript",
  "Node.js",
  "Kafka",
  "Docker",
  "PostgreSQL",
  "Redis",
  "AWS EC2",
  "OCI",
  "Cloudflare",
  "React",
];

interface OverviewTelemetryProps {
  healthTargets: SiteConfig["healthTargets"];
}

/**
 * 3-column bento telemetry strip: monochrome-to-brand stack, enterprise automation focus,
 * and live `/api/health` self-hosted infrastructure status.
 */
export function OverviewTelemetry({ healthTargets }: OverviewTelemetryProps) {
  const { health, healthLoading } = useCommands();

  const nodes = healthTargets.map((target) => {
    const live = health?.services.find((service) => service.name === target.name);
    return {
      name: target.name,
      role: target.role,
      ok: live?.ok ?? null,
      latencyMs: live?.latencyMs ?? null,
    };
  });

  return (
    <section
      aria-label="Systems and infrastructure overview"
      className="grid grid-cols-1 gap-4 md:grid-cols-3"
    >
      {/* 1. Infrastructure & Stack */}
      <SpotlightCard className="p-5">
        <div className="mb-3.5 flex items-center gap-2">
          <Layers className="h-4 w-4 text-[var(--accent)]" strokeWidth={1.5} />
          <h2 className="font-mono text-xs font-medium tracking-wider text-[var(--text-secondary)] uppercase">
            Infrastructure &amp; Stack
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {OVERVIEW_STACK.map((name) => (
            <div
              key={name}
              className="group flex items-center gap-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-1.5 text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              <TechIcon name={name} size={14} />
              <span className="truncate font-mono text-[11.5px]">{name}</span>
            </div>
          ))}
        </div>
      </SpotlightCard>

      {/* 2. Enterprise Automation Focus */}
      <SpotlightCard className="p-5">
        <div className="flex h-full flex-col justify-between gap-4">
          <div>
            <div className="mb-3.5 flex items-center gap-2">
              <Workflow className="h-4 w-4 text-[var(--accent)]" strokeWidth={1.5} />
              <h2 className="font-mono text-xs font-medium tracking-wider text-[var(--text-secondary)] uppercase">
                Production Focus
              </h2>
            </div>

            <p className="mb-1.5 text-sm font-semibold text-[var(--text-primary)]">
              TCS · L2 Application Support
            </p>
            <p className="text-[13px] leading-relaxed text-[var(--text-secondary)]">
              Building automated Known Error Database (KEDB) incident-triage agents in Microsoft
              Copilot Studio &amp; M365 Agent Builder across Dynamics 365 CRM, shipping workflows,
              and SAP (TM/SD/FICO/MM).
            </p>
          </div>

          <Link
            href="/projects/enterprise-triage-agent"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--accent)] hover:underline"
          >
            <Lock className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />
            <span>Inspect sanitized architecture</span>
            <ChevronRight className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />
          </Link>
        </div>
      </SpotlightCard>

      {/* 3. Self-Hosted Environment (Live /api/health) */}
      <SpotlightCard className="p-5">
        <div className="flex h-full flex-col justify-between gap-4">
          <div>
            <div className="mb-3.5 flex items-center gap-2">
              <Server className="h-4 w-4 text-[var(--status-ok)]" strokeWidth={1.5} />
              <h2 className="font-mono text-xs font-medium tracking-wider text-[var(--text-secondary)] uppercase">
                Self-Hosted Environment
              </h2>
            </div>

            <div className="space-y-2 font-mono text-xs">
              {nodes.map((node) => {
                const isChecking = healthLoading || node.ok === null;
                const statusText = isChecking
                  ? node.role
                  : node.ok
                    ? `${node.latencyMs ?? "?"}ms`
                    : "Unreachable";

                return (
                  <div
                    key={node.name}
                    className="flex items-center justify-between gap-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-2"
                  >
                    <div className="flex min-w-0 items-center gap-2">
                      <span
                        aria-hidden="true"
                        className={cn(
                          "h-2 w-2 shrink-0 rounded-full",
                          isChecking
                            ? "bg-[var(--text-muted)]"
                            : node.ok
                              ? "bg-[var(--status-ok)]"
                              : "bg-[var(--status-warn)]"
                        )}
                      />
                      <span className="truncate text-[var(--text-primary)]">{node.name}</span>
                    </div>
                    <span
                      className={cn(
                        "shrink-0 text-[11px] tabular-nums",
                        node.ok === false ? "text-[var(--status-warn)]" : "text-[var(--text-muted)]"
                      )}
                    >
                      {statusText}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <p className="font-mono text-[11px] text-[var(--text-muted)]">
            Live probe via /api/health · DNS by Cloudflare
          </p>
        </div>
      </SpotlightCard>
    </section>
  );
}
