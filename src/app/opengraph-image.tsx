import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { getSiteConfig } from "@/lib/content";

export const alt = "Pranav Pradhan — codeprnv.org";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const CORE_STACK = ["TypeScript", "Node.js", "Confluent Kafka", "Docker", "OCI", "AWS EC2"];

export default async function RootOpenGraphImage() {
  const siteConfig = getSiteConfig();

  const [geistRegular, geistBold, geistMono] = await Promise.all([
    readFile(join(process.cwd(), "node_modules/geist/dist/fonts/geist-sans/Geist-Regular.ttf")),
    readFile(join(process.cwd(), "node_modules/geist/dist/fonts/geist-sans/Geist-Bold.ttf")),
    readFile(join(process.cwd(), "node_modules/geist/dist/fonts/geist-mono/GeistMono-Regular.ttf")),
  ]);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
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
        {/* Top Domain + Availability */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "999px",
                backgroundColor: "#38bdf8",
              }}
            />
            <span
              style={{
                fontFamily: "GeistMono",
                fontSize: "22px",
                color: "#f2f3f5",
              }}
            >
              {siteConfig.domain}
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              border: "1px solid #272a31",
              backgroundColor: "#0d0e10",
              borderRadius: "999px",
              padding: "8px 18px",
            }}
          >
            <div
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "999px",
                backgroundColor: "#4ade80",
              }}
            />
            <span
              style={{
                fontFamily: "GeistMono",
                fontSize: "16px",
                color: "#9ba1ae",
              }}
            >
              {siteConfig.availability.label}
            </span>
          </div>
        </div>

        {/* Center Identity */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.08,
              color: "#f2f3f5",
            }}
          >
            {siteConfig.owner.name}
          </div>
          <div
            style={{
              fontSize: "28px",
              color: "#9ba1ae",
              lineHeight: 1.35,
            }}
          >
            {siteConfig.owner.role}
          </div>
          <div
            style={{
              display: "flex",
              fontFamily: "GeistMono",
              fontSize: "18px",
              color: "#848c9c",
            }}
          >
            {`${siteConfig.owner.location} · ${siteConfig.owner.timezone}`}
          </div>
        </div>

        {/* Bottom Core Stack Strip */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
          {CORE_STACK.map((item) => (
            <div
              key={item}
              style={{
                display: "flex",
                border: "1px solid #272a31",
                backgroundColor: "#0d0e10",
                borderRadius: "8px",
                padding: "8px 16px",
                fontFamily: "GeistMono",
                fontSize: "17px",
                color: "#9ba1ae",
              }}
            >
              {item}
            </div>
          ))}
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
