import { allProjects, resume } from "content-collections";
import { siteConfig } from "../../content/site.config";
import type { ProjectCategory, ResumeData, SiteConfig } from "./schemas";

export type ProjectEntry = (typeof allProjects)[number];

export interface ProjectCategoryCount {
  id: "all" | ProjectCategory;
  label: string;
  count: number;
}

const CATEGORY_LABELS: Record<"all" | ProjectCategory, string> = {
  all: "All",
  backend: "Backend",
  microservices: "Microservices",
  devops: "DevOps & Self-Hosting",
  automation: "Automation",
};

/**
 * Returns all project case studies sorted ascending by `order`.
 */
export function getAllProjects(): ProjectEntry[] {
  return [...allProjects].sort((a, b) => a.order - b.order);
}

/**
 * Returns featured projects for the Overview `/` row.
 */
export function getFeaturedProjects(): ProjectEntry[] {
  return getAllProjects().filter((project) => project.featured);
}

/**
 * Finds a project case study by its URL slug.
 */
export function getProjectBySlug(slug: string): ProjectEntry | undefined {
  return allProjects.find((project) => project.slug === slug);
}

/**
 * Computes filter categories with live item counts from compiled MDX projects.
 */
export function getProjectCategoriesWithCounts(): ProjectCategoryCount[] {
  const projects = getAllProjects();
  const categories: ("all" | ProjectCategory)[] = [
    "all",
    "backend",
    "microservices",
    "devops",
    "automation",
  ];

  return categories.map((id) => ({
    id,
    label: CATEGORY_LABELS[id],
    count:
      id === "all"
        ? projects.length
        : projects.filter((project) => project.categories.includes(id)).length,
  }));
}

/**
 * Returns the Zod-validated `content/resume.json` singleton.
 */
export function getResumeData(): ResumeData {
  return resume;
}

/**
 * Returns the Zod-validated site configuration.
 */
export function getSiteConfig(): SiteConfig {
  return siteConfig;
}
