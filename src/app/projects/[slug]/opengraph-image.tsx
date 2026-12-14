import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { getAllProjects, getProjectBySlug, getSiteConfig } from "@/lib/content";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllProjects().map((project) => ({ slug: project.slug }));
}

export default async function ProjectOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  const siteConfig = getSiteConfig();

  const [geistRegular, geistBold, geistMono] = await Promise.all([
    readFile(join(process.cwd(), "node_modules/geist/dist/fonts/geist-sans/Geist-Regular.ttf")),
    readFile(join(process.cwd(), "node_modules/geist/dist/fonts/geist-sans/Geist-Bold.ttf")),
    readFile(join(process.cwd(), "node_modules/geist/dist/fonts/geist-mono/GeistMono-Regular.ttf")),
  ]);

  const heading = project ? project.shortTitle : siteConfig.owner.name;
  const tagline = project ? project.tagline : siteConfig.owner.role;
  const stack = project ? project.stack.slice(0, 5) : ["TypeScript", "Node.js", "Docker"];

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        backgroundColor: "#0d0e10",
        padding: "56px",
        color: "#f2f3f5",
        fontFamily: "Geist",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          backgroundColor: "#16181c",
          border: "1px solid #272a31",
          borderRadius: "16px",
          padding: "48px",
        }}
      >
        {/* Breadcrumb + NDA/Public status */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              fontFamily: "GeistMono",
              fontSize: "20px",
              color: "#9ba1ae",
            }}
          >
            <span style={{ color: "#38bdf8" }}>{siteConfig.domain}</span>
            <span>/</span>
            <span>projects</span>
            <span>/</span>
            <span style={{ color: "#f2f3f5" }}>{project?.slug ?? "overview"}</span>
          </div>

          {project?.nda ? (
            <div
              style={{
                display: "flex",
                border: "1px solid #38bdf8",
                backgroundColor: "rgba(56, 189, 248, 0.12)",
                borderRadius: "999px",
                padding: "6px 16px",
                fontFamily: "GeistMono",
                fontSize: "16px",
                color: "#f2f3f5",
              }}
            >
              NDA · Sanitized Architecture Case Study
            </div>
          ) : (
            <div
              style={{
                display: "flex",
                border: "1px solid #272a31",
                backgroundColor: "#0d0e10",
                borderRadius: "999px",
                padding: "6px 16px",
                fontFamily: "GeistMono",
                fontSize: "16px",
                color: "#9ba1ae",
              }}
            >
              {project?.year ?? "2026"}
            </div>
          )}
        </div>

        {/* Title + Tagline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "56px",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
              color: "#f2f3f5",
            }}
          >
            {heading}
          </div>
          <div
            style={{
              fontSize: "26px",
              lineHeight: 1.4,
              color: "#9ba1ae",
              maxWidth: "960px",
            }}
          >
            {tagline}
          </div>
        </div>

        {/* Stack + Author */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            gap: "16px",
          }}
        >
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            {stack.map((item) => (
              <div
                key={item}
                style={{
                  display: "flex",
                  border: "1px solid #272a31",
                  backgroundColor: "#0d0e10",
                  borderRadius: "8px",
                  padding: "8px 14px",
                  fontFamily: "GeistMono",
                  fontSize: "16px",
                  color: "#9ba1ae",
                }}
              >
                {item}
              </div>
            ))}
          </div>

          <span
            style={{
              fontFamily: "GeistMono",
              fontSize: "18px",
              color: "#848c9c",
            }}
          >
            {siteConfig.owner.name}
          </span>
        </div>
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: "Geist", data: geistRegular, weight: 400, style: "normal" },
        { name: "Geist", data: geistBold, weight: 700, style: "normal" },
        { name: "GeistMono", data: geistMono, weight: 400, style: "normal" },
      ],
    }
  );
}
