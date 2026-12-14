import { defineCollection, defineConfig, defineSingleton } from "@content-collections/core";
import { compileMDX } from "@content-collections/mdx";
import GithubSlugger from "github-slugger";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { z } from "zod";
import { ProjectFrontmatterSchema, ResumeSchema, type TocHeading } from "./src/lib/schemas";

function extractTocHeadings(markdown: string): TocHeading[] {
  const slugger = new GithubSlugger();
  const headings: TocHeading[] = [];
  let inCodeFence = false;

  for (const rawLine of markdown.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (line.startsWith("```") || line.startsWith("~~~")) {
      inCodeFence = !inCodeFence;
      continue;
    }
    if (inCodeFence) continue;

    const match = /^(#{2,3})\s+(.+?)\s*#*$/.exec(line);
    if (!match) continue;

    const level = match[1].length as 2 | 3;
    const title = match[2].replace(/`([^`]+)`/g, "$1").trim();
    headings.push({
      id: slugger.slug(title),
      title,
      level,
    });
  }

  return headings;
}

const projects = defineCollection({
  name: "projects",
  directory: "content/projects",
  include: "*.mdx",
  schema: ProjectFrontmatterSchema.extend({
    content: z.string().min(20),
  }),
  transform: async (document, context) => {
    const mdx = await compileMDX(context, document, {
      remarkPlugins: [remarkGfm],
      rehypePlugins: [
        rehypeSlug,
        [rehypeAutolinkHeadings, { behavior: "wrap" }],
        [
          rehypePrettyCode,
          {
            theme: {
              dark: "github-dark-dimmed",
              light: "github-light",
            },
            keepBackground: false,
          },
        ],
      ],
    });

    const wordCount = document.content.trim().split(/\s+/).length;
    const readingTimeMinutes = Math.max(1, Math.ceil(wordCount / 220));
    const headings = extractTocHeadings(document.content);

    return {
      ...document,
      mdx,
      headings,
      readingTimeMinutes,
    };
  },
  onSuccess: (docs) => {
    const slugs = new Set<string>();
    const orders = new Set<number>();
    for (const doc of docs) {
      if (slugs.has(doc.slug)) {
        throw new Error(`Duplicate project slug detected: "${doc.slug}"`);
      }
      if (orders.has(doc.order)) {
        throw new Error(`Duplicate project order detected: ${doc.order} (${doc.slug})`);
      }
      slugs.add(doc.slug);
      orders.add(doc.order);
    }
  },
});

const resume = defineSingleton({
  name: "resume",
  filePath: "content/resume.json",
  parser: "json",
  schema: ResumeSchema,
});

export default defineConfig({
  content: [projects, resume],
});
