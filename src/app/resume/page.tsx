import type { Metadata } from "next";
import { ResumeActions } from "@/components/sections/ResumeActions";
import { getResumeData } from "@/lib/content";

export const metadata: Metadata = {
  title: "Resume — Pranav Pradhan",
  description:
    "Printable A4 engineering resume for Pranav Pradhan — distributed backend systems, multi-cloud self-hosting, and enterprise automation.",
};

function stripUrlScheme(url: string) {
  return url.replace(/^https?:\/\//, "");
}

export default function ResumePage() {
  const resume = getResumeData();

  return (
    <main className="mx-auto max-w-[860px] px-4 pt-8 pb-16 sm:px-6 print:max-w-none print:px-0 print:py-0 print:pb-0">
      <ResumeActions updatedAt={resume.updatedAt} />

      <article
        aria-label="Curriculum Vitae"
        className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-9 print:rounded-none print:border-none print:bg-white print:p-0"
      >
        {/* Header */}
        <header className="border-b border-[var(--border-subtle)] pb-4 print:pb-2.5">
          <h1 className="text-xl font-semibold tracking-tight text-[var(--text-primary)] uppercase sm:text-2xl print:text-[18px]">
            {resume.basics.name}
          </h1>
          <p className="mt-0.5 text-sm font-medium text-[var(--text-secondary)] print:text-[11px]">
            {resume.basics.headline}
          </p>

          <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] text-[var(--text-muted)] print:mt-1 print:text-[9.5px]">
            <span>{resume.basics.location}</span>
            <span aria-hidden="true">·</span>
            <a
              href={`mailto:${resume.basics.email}`}
              className="text-[var(--text-secondary)] hover:text-[var(--accent)] print:text-black"
            >
              {resume.basics.email}
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={resume.basics.website}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--text-secondary)] hover:text-[var(--accent)] print:text-black"
            >
              {stripUrlScheme(resume.basics.website)}
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={resume.basics.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--text-secondary)] hover:text-[var(--accent)] print:text-black"
            >
              {stripUrlScheme(resume.basics.github)}
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={resume.basics.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--text-secondary)] hover:text-[var(--accent)] print:text-black"
            >
              {stripUrlScheme(resume.basics.linkedin)}
            </a>
          </div>

          <p className="mt-3 text-[13px] leading-relaxed text-[var(--text-secondary)] print:mt-2 print:text-[10px] print:leading-[1.35]">
            {resume.basics.summary}
          </p>
        </header>

        <div className="mt-5 space-y-6 print:mt-3 print:space-y-3.5">
          {/* Experience */}
          <section>
            <h2 className="mb-3 border-b border-[var(--border-subtle)] pb-1 font-mono text-[11px] font-semibold tracking-wider text-[var(--text-primary)] uppercase print:mb-1.5 print:text-[9.5px]">
              Experience
            </h2>

            <div className="space-y-4 print:space-y-2.5">
              {resume.experience.map((role) => (
                <div key={`${role.company}-${role.period}`}>
                  <div className="flex flex-col justify-between gap-0.5 sm:flex-row sm:items-baseline">
                    <h3 className="text-[13px] font-semibold text-[var(--text-primary)] print:text-[10.5px]">
                      {role.company} —{" "}
                      <span className="font-medium text-[var(--text-secondary)]">{role.role}</span>
                    </h3>
                    <span className="font-mono text-[11px] text-[var(--text-muted)] tabular-nums print:text-[9.5px]">
                      {role.period}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--text-muted)] print:text-[9.5px]">
                    {role.location} · {role.context}
                  </p>
                  <ul className="mt-1.5 space-y-1 text-[12.5px] leading-relaxed text-[var(--text-secondary)] print:mt-1 print:space-y-0.5 print:text-[10px] print:leading-[1.32]">
                    {role.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-2">
                        <span aria-hidden="true" className="text-[var(--text-muted)]">
                          –
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Selected Projects */}
          <section>
            <h2 className="mb-3 border-b border-[var(--border-subtle)] pb-1 font-mono text-[11px] font-semibold tracking-wider text-[var(--text-primary)] uppercase print:mb-1.5 print:text-[9.5px]">
              Selected Projects
            </h2>

            <ul className="space-y-2.5 print:space-y-1.5">
              {resume.projects.map((project) => (
                <li
                  key={project.name}
                  className="text-[12.5px] leading-relaxed print:text-[10px] print:leading-[1.32]"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                    <span className="font-semibold text-[var(--text-primary)]">{project.name}</span>
                    {project.url ? (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-[11px] text-[var(--text-muted)] hover:text-[var(--accent)] print:text-[9px] print:text-black"
                      >
                        {stripUrlScheme(project.url)}
                      </a>
                    ) : null}
                  </div>
                  <p className="text-[var(--text-secondary)]">
                    {project.summary}{" "}
                    <span className="font-mono text-[11px] text-[var(--text-muted)] print:text-[9px]">
                      [{project.stack.join(", ")}]
                    </span>
                  </p>
                </li>
              ))}
            </ul>
          </section>

          {/* Technical Skills */}
          <section>
            <h2 className="mb-3 border-b border-[var(--border-subtle)] pb-1 font-mono text-[11px] font-semibold tracking-wider text-[var(--text-primary)] uppercase print:mb-1.5 print:text-[9.5px]">
              Technical Skills
            </h2>

            <dl className="space-y-1.5 text-[12.5px] print:space-y-1 print:text-[10px] print:leading-[1.3]">
              {resume.skills.map((skill) => (
                <div key={skill.group} className="flex flex-col gap-0.5 sm:flex-row sm:gap-2">
                  <dt className="shrink-0 font-semibold text-[var(--text-primary)] sm:w-44 print:w-36">
                    {skill.group}:
                  </dt>
                  <dd className="text-[var(--text-secondary)]">{skill.items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </section>

          {/* Education */}
          <section>
            <h2 className="mb-3 border-b border-[var(--border-subtle)] pb-1 font-mono text-[11px] font-semibold tracking-wider text-[var(--text-primary)] uppercase print:mb-1.5 print:text-[9.5px]">
              Education
            </h2>

            <div className="space-y-2 print:space-y-1">
              {resume.education.map((edu) => (
                <div key={edu.degree}>
                  <div className="flex flex-col justify-between gap-0.5 sm:flex-row sm:items-baseline">
                    <h3 className="text-[13px] font-semibold text-[var(--text-primary)] print:text-[10.5px]">
                      {edu.degree} —{" "}
                      <span className="font-normal text-[var(--text-secondary)]">
                        {edu.institution}
                      </span>
                    </h3>
                    <span className="font-mono text-[11px] text-[var(--text-muted)] tabular-nums print:text-[9.5px]">
                      {edu.period}
                    </span>
                  </div>
                  {edu.details ? (
                    <p className="mt-0.5 text-[12px] text-[var(--text-secondary)] print:text-[9.5px]">
                      {edu.details}
                    </p>
                  ) : null}
                </div>
              ))}
            </div>
          </section>
        </div>
      </article>
    </main>
  );
}
