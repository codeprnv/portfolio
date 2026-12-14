import Link from "next/link";
import { ArrowLeft, FolderGit2, Mail } from "lucide-react";

export default function NotFound() {
  return (
    <main className="mx-auto flex max-w-[1040px] flex-1 items-center px-4 py-16 sm:px-6">
      <section className="w-full max-w-[620px] rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8">
        <h1 className="text-2xl font-semibold tracking-tight text-[var(--text-primary)] tabular-nums">
          404 · Nothing mapped at this endpoint
        </h1>
        <p className="mt-2 max-w-[58ch] text-sm leading-relaxed text-[var(--text-secondary)]">
          The requested path doesn&apos;t exist on codeprnv.org. Use the links below or press{" "}
          <span className="font-mono text-xs text-[var(--text-primary)]">⌘K / Ctrl+K</span> to jump
          anywhere in the workspace.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-2.5">
          <Link
            href="/"
            className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[var(--accent)]/40 bg-[var(--accent-soft)] px-3.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[var(--accent)]" strokeWidth={1.5} />
            <span>Back to Overview</span>
          </Link>

          <Link
            href="/projects"
            className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
          >
            <FolderGit2 className="h-3.5 w-3.5 text-[var(--text-secondary)]" strokeWidth={1.5} />
            <span>Browse Projects</span>
          </Link>

          <Link
            href="/contact"
            className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
          >
            <Mail className="h-3.5 w-3.5 text-[var(--text-secondary)]" strokeWidth={1.5} />
            <span>Send Message</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
