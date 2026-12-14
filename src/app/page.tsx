import { getFeaturedProjects, getSiteConfig } from "@/lib/content";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { HeroReveal } from "@/components/sections/HeroReveal";
import { OverviewHeroActions } from "@/components/sections/OverviewHeroActions";
import { FeaturedProjectCard } from "@/components/sections/FeaturedProjectCard";
import { OverviewTelemetry } from "@/components/sections/OverviewTelemetry";

export default function OverviewPage() {
  const siteConfig = getSiteConfig();
  const featured = getFeaturedProjects();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        name: siteConfig.owner.name,
        url: siteConfig.siteUrl,
        email: `mailto:${siteConfig.owner.email}`,
        jobTitle: siteConfig.owner.role,
        sameAs: [siteConfig.owner.github, siteConfig.owner.linkedin],
      },
      {
        "@type": "WebSite",
        name: siteConfig.domain,
        url: siteConfig.siteUrl,
      },
    ],
  };

  return (
    <main className="mx-auto max-w-[1040px] space-y-6 px-4 py-6 sm:px-6 sm:py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replaceAll("<", "\\u003c"),
        }}
      />
      {/* Compact Hero Workspace Card */}
      <SpotlightCard className="p-6 sm:p-8">
        <HeroReveal>
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-1 font-mono text-xs text-[var(--text-secondary)]">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[var(--status-ok)]" />
              <span>{siteConfig.availability.label}</span>
            </div>

            <div className="space-y-1.5">
              <div className="overflow-hidden">
                <h1
                  data-hero-line
                  className="text-[34px] font-semibold leading-[1.1] tracking-[-0.03em] text-[var(--text-primary)] sm:text-[38px]"
                >
                  {siteConfig.owner.name}
                </h1>
              </div>

              <div className="overflow-hidden">
                <p
                  data-hero-line
                  className="text-base font-medium text-[var(--text-secondary)] sm:text-[17px]"
                >
                  {siteConfig.owner.role}
                </p>
              </div>

              <p className="font-mono text-xs text-[var(--text-muted)]">
                {siteConfig.owner.location} · {siteConfig.owner.timezone}
              </p>
            </div>

            <p className="max-w-[65ch] text-[15px] leading-[1.6] text-[var(--text-secondary)]">
              I design, deploy, and self-host distributed microservices by night, and automate
              enterprise operations workflows by day. Focused on TypeScript, Node.js, Docker, Kafka,
              and resilient backend infrastructure.
            </p>

            <OverviewHeroActions />
          </div>
        </HeroReveal>
      </SpotlightCard>

      {/* Featured Systems Row (2-column grid visible above the fold) */}
      <section
        aria-label="Featured distributed systems"
        className="grid grid-cols-1 gap-4 md:grid-cols-2"
      >
        {featured.map((project) => (
          <FeaturedProjectCard
            key={project.slug}
            slug={project.slug}
            title={project.title}
            summary={project.summary}
            stack={project.stack}
            highlights={project.highlights}
            visualType={project.visualType === "screenshot" ? "diagram-aegis" : project.visualType}
          />
        ))}
      </section>

      {/* 3-Column Bento Telemetry Strip */}
      <OverviewTelemetry healthTargets={siteConfig.healthTargets} />
    </main>
  );
}
