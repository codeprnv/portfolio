# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js App Router (TypeScript strict), Tailwind CSS v4, Content Collections + Zod v4, Motion (`LazyMotion`), GSAP, `cmdk`, `next-themes`, Playwright — deployed on Vercel (with 5 top-level routes: Overview, Projects, Experience, About, Resume).

## Users

Primary visitors are technical recruiters, engineering hiring managers, and staff/senior backend engineers evaluating Pranav Pradhan's distributed systems work, enterprise automation experience, and engineering judgment on `codeprnv.org`.

## Product Purpose

Showcase Pranav Pradhan's production engineering, self-hosted distributed microservices, and enterprise support automation through fast, navigable case studies, live infrastructure verification, and an immediately printable 1-page resume.

## Positioning

Combines self-hosted multi-service backend architecture (`Aegis`, `Zyra`, `MovieFlix`, `Validus` across OCI, AWS EC2, Docker, Kafka, PostgreSQL, Redis, and Cloudflare) with real-world enterprise operations automation (TCS L2 application support across Dynamics 365 CRM, shipping lifecycle systems, and SAP modules using Microsoft Copilot Studio & M365 Agent Builder).

## Operating Context

- Primary desktop and mobile web reading, plus keyboard-first navigation (`⌘K` / `Ctrl+K` command palette and global `G`-chords: `G O`, `G P`, `G E`, `G A`, `G R`, `G C`).
- Recruiter PDF export and browser print workflows from `/resume` (`content/resume.json` as single source of truth).
- Live endpoint health probing (`/api/health`) against self-hosted services (`aegis.codeprnv.org`, `validus.codeprnv.org`).
- Rate-limited contact & NDA walkthrough inquiry workflow (`/contact` -> `POST /api/contact` via Resend + Upstash Redis sliding-window rate limiting + honeypot).

## Capabilities and Constraints

- **Strict NDA Boundary:** Never disclose the employer's client name publicly; refer to the engagement generically as *"Global Maritime / Container Shipping Logistics Operations"*. Naming TCS, Microsoft Copilot Studio, M365 Agent Builder, Dynamics 365 CRM, and SAP modules (TM/SD/FICO/MM) is approved for local development and flagged for pre-launch NDA review.
- **Zero Fabricated Metrics:** Never invent quantitative traffic, latency, SLA, or ticket-reduction figures. Display only verified qualitative outcomes or honest live probe results.
- **Content Decoupling:** All projects, resume data, and site metadata live in `content/` and are validated at build time via Zod.
- **Open Content Inputs (To Be Supplied Progressively):** Final contact email, exact GitHub/live URLs, exact B.Sc. institution/dates, verified resume bullets, and real screenshots/photography (`public/images/`).

## Brand Commitments

- **Domain & Identity:** `codeprnv.org` — Pranav Pradhan (Backend-Leaning Full-Stack Developer & Systems Builder, Thane / Mumbai, India).
- **Voice & Tone:** Quiet, precise, technical, with dry wit strictly isolated to `⌘K` easter eggs, empty filter states, clipboard toasts, footer metadata, and `404`. `/resume`, dates, navigation, and primary CTAs remain 100% professional.

## Evidence on Hand

- 5 planned project case studies (`Aegis`, `Zyra`, `MovieFlix`, `Validus`, `Enterprise Logistics AI Triage Agent [NDA]`).
- Concept UI mockups and React prototype reviewed in `docs/design_review_plan.md`.
- Real UI screenshots and photography assets are not yet supplied (tracked via `public/README_ASSETS.md` once created in Phase 1).

## Product Principles

1. Let real architecture, verified system diagrams, and honest status speak louder than decorative flair or invented metrics.
2. Treat keyboard navigation (`⌘K`, `G`-chords) as a first-class workflow without overriding native browser shortcuts.
3. Enforce a single source of truth for resume content, project metadata, and command entries.
4. Keep enterprise confidentiality and accessibility non-negotiable across every page.

## Accessibility & Inclusion

- WCAG AA contrast (`>= 4.5:1` for body/small text) across both Dark (default) and Light themes.
- Full keyboard-only operability, ARIA-compliant command palette/modals, and complete `prefers-reduced-motion` support.
