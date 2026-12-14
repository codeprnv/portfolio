import {
  ProjectInspector,
  type InspectorProjectData,
} from "@/components/sections/ProjectInspector";
import { getAllProjects, getProjectBySlug } from "@/lib/content";
import * as React from "react";

export function generateStaticParams() {
  return getAllProjects().map((project) => ({ slug: project.slug }));
}

async function ProjectInspectorLoader({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return null;

  const data: InspectorProjectData = {
    slug: project.slug,
    title: project.title,
    shortTitle: project.shortTitle,
    year: project.year,
    summary: project.summary,
    categories: project.categories,
    stack: project.stack,
    highlights: project.highlights,
    visualType: project.visualType,
    image: project.image,
    nda: project.nda,
    links: project.links,
    traceSteps: project.traceSteps,
  };

  return <ProjectInspector project={data} />;
}

export default function InterceptedProjectModalPage({ params }: PageProps<"/projects/[slug]">) {
  return (
    <React.Suspense fallback={null}>
      <ProjectInspectorLoader params={params} />
    </React.Suspense>
  );
}
