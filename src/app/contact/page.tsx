import * as React from "react";
import type { Metadata } from "next";
import { ContactDirectChannels } from "@/components/sections/ContactDirectChannels";
import { ContactFormClient } from "@/components/sections/ContactFormClient";

export const metadata: Metadata = {
  title: "Contact — Pranav Pradhan",
  description:
    "Send a direct inquiry, discuss backend or cloud engineering roles, or request an NDA architecture walkthrough.",
};

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-[1040px] px-4 py-10 sm:px-6">
      <header className="mb-8 border-b border-[var(--border-subtle)] pb-6">
        <h1 className="text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
          Contact
        </h1>
        <p className="mt-1.5 max-w-[66ch] text-sm leading-relaxed text-[var(--text-secondary)]">
          Send a message, discuss backend or cloud roles, or request an NDA architecture
          walkthrough.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <React.Suspense
            fallback={
              <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 font-mono text-xs text-[var(--text-muted)]">
                Loading contact form…
              </div>
            }
          >
            <ContactFormClient />
          </React.Suspense>
        </div>

        <div className="lg:col-span-5">
          <ContactDirectChannels />
        </div>
      </div>
    </main>
  );
}
