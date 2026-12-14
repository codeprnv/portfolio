import { z } from "zod";

export const ProjectCategorySchema = z.enum(["backend", "microservices", "devops", "automation"]);

export const ProjectVisualTypeSchema = z.enum([
  "diagram-aegis",
  "diagram-zyra",
  "diagram-nda",
  "screenshot",
]);

export const TocHeadingSchema = z.object({
  id: z.string(),
  title: z.string(),
  level: z.union([z.literal(2), z.literal(3)]),
});

export const TraceStepSchema = z.object({
  step: z.number().int().positive(),
  title: z.string().min(2).max(60),
  actor: z.string().min(2).max(40),
  detail: z.string().min(10).max(220),
  highlightNodeIds: z.array(z.string()).default([]),
});

export const ProjectFrontmatterSchema = z
  .object({
    title: z.string().min(2),
    slug: z.string().regex(/^[a-z0-9-]+$/),
    shortTitle: z.string().min(2),
    tagline: z.string().max(110),
    summary: z.string().max(240),
    year: z.string().regex(/^\d{4}$/),
    order: z.number().int().positive(),
    featured: z.boolean().default(false),
    nda: z.boolean().default(false),
    categories: z.array(ProjectCategorySchema).min(1),
    stack: z.array(z.string().min(1)).min(1).max(7),
    highlights: z.array(z.string().min(1)).min(1).max(3),
    visualType: ProjectVisualTypeSchema,
    image: z.string().startsWith("/images/").optional(),
    repoFullName: z
      .string()
      .regex(/^[^/]+\/[^/]+$/)
      .optional(),
    links: z
      .object({
        live: z.url().optional(),
        repo: z.url().optional(),
      })
      .default({}),
    traceSteps: z.array(TraceStepSchema).max(5).optional(),
  })
  .refine((data) => !(data.visualType === "screenshot" && !data.image), {
    path: ["image"],
    message: 'Projects with visualType "screenshot" must define an "/images/..." path.',
  })
  .refine((data) => !(data.nda && (data.links.live || data.links.repo)), {
    path: ["links"],
    message: "NDA projects cannot expose public live or repository URLs.",
  });

export const ResumeSchema = z.object({
  updatedAt: z.string(),
  basics: z.object({
    name: z.string(),
    headline: z.string(),
    location: z.string(),
    email: z.email(),
    website: z.url(),
    github: z.url(),
    linkedin: z.url(),
    summary: z.string(),
  }),
  experience: z.array(
    z.object({
      company: z.string(),
      role: z.string(),
      context: z.string(),
      location: z.string(),
      period: z.string(),
      bullets: z.array(z.string()).min(1),
      tags: z.array(z.string()),
    })
  ),
  projects: z.array(
    z.object({
      name: z.string(),
      summary: z.string(),
      stack: z.array(z.string()),
      url: z.string().optional(),
    })
  ),
  skills: z.array(
    z.object({
      group: z.string(),
      items: z.array(z.string()).min(1),
    })
  ),
  education: z.array(
    z.object({
      degree: z.string(),
      institution: z.string(),
      period: z.string(),
      details: z.string().optional(),
    })
  ),
});

export const PhotographyItemSchema = z.object({
  id: z.string(),
  title: z.string(),
  src: z.string().startsWith("/images/"),
  alt: z.string().min(5),
  exif: z.string(),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
});

export const HealthTargetSchema = z.object({
  name: z.string(),
  url: z.url(),
  role: z.string(),
});

export const SiteConfigSchema = z.object({
  domain: z.string(),
  siteUrl: z.url(),
  version: z.string(),
  availability: z.object({
    status: z.enum(["open", "busy"]),
    label: z.string(),
  }),
  owner: z.object({
    name: z.string(),
    role: z.string(),
    location: z.string(),
    timezone: z.string(),
    email: z.email(),
    github: z.url(),
    linkedin: z.url(),
    portrait: z.object({
      src: z.string().startsWith("/images/"),
      alt: z.string(),
      width: z.number().int().positive(),
      height: z.number().int().positive(),
    }),
  }),
  environment: z.object({
    os: z.string(),
    editor: z.string(),
    infra: z.array(z.string()).min(1),
  }),
  photography: z.array(PhotographyItemSchema).length(3),
  healthTargets: z.array(HealthTargetSchema).min(1),
});

export const ContactTopicSchema = z.enum(["general", "role", "nda-walkthrough", "consulting"]);

export const ContactPayloadSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(80, "Name must be 80 characters or fewer."),
  email: z
    .email("Please enter a valid email address.")
    .max(160, "Email address must be 160 characters or fewer."),
  topic: ContactTopicSchema,
  message: z
    .string()
    .trim()
    .min(20, "Please write at least 20 characters so I have enough context.")
    .max(2000, "Message must be 2000 characters or fewer."),
  website: z.string().max(200).optional(),
  startedAt: z.number().int().positive(),
});

export type ProjectCategory = z.infer<typeof ProjectCategorySchema>;
export type ProjectVisualType = z.infer<typeof ProjectVisualTypeSchema>;
export type ProjectFrontmatter = z.infer<typeof ProjectFrontmatterSchema>;
export type ResumeData = z.infer<typeof ResumeSchema>;
export type SiteConfig = z.infer<typeof SiteConfigSchema>;
export type TocHeading = z.infer<typeof TocHeadingSchema>;
export type TraceStep = z.infer<typeof TraceStepSchema>;
export type ContactTopic = z.infer<typeof ContactTopicSchema>;
export type ContactPayload = z.infer<typeof ContactPayloadSchema>;
