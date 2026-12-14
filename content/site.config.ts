import { SiteConfigSchema, type SiteConfig } from "../src/lib/schemas";

const rawSiteConfig: SiteConfig = {
  domain: "codeprnv.org",
  siteUrl: "https://codeprnv.org",
  version: "0.1.0",
  availability: {
    status: "open",
    label: "Open to backend, cloud & systems roles",
  },
  owner: {
    name: "Pranav Pradhan",
    role: "Backend-Leaning Full-Stack Developer & Systems Builder",
    location: "Thane / Mumbai, India",
    timezone: "UTC+5:30",
    email: "contact@codeprnv.org",
    github: "https://github.com/codeprnv",
    linkedin: "https://linkedin.com/in/codexprnv",
    portrait: {
      src: "/images/portrait.png",
      alt: "Portrait of Pranav Pradhan",
      width: 176,
      height: 176,
    },
  },
  environment: {
    os: "Windows / WSL + Linux VMs",
    editor: "VS Code",
    infra: ["Docker Compose", "OCI", "AWS EC2", "Nginx", "Cloudflare"],
  },
  photography: [
    {
      id: "sahyadri-trek",
      title: "Sahyadri Ridge",
      src: "/images/photography/sahyadri-trek.png",
      alt: "Mountain ridge along a Maharashtra Sahyadri trek",
      exif: "SAHYADRI · 24mm · f/1.8",
      width: 800,
      height: 600,
    },
    {
      id: "dusk-architecture",
      title: "Dusk Framing",
      src: "/images/photography/dusk-architecture.png",
      alt: "Architectural silhouette framed during dusk light",
      exif: "THANE DUSK · 50mm · ISO 400",
      width: 800,
      height: 600,
    },
    {
      id: "floral-macro",
      title: "Monsoon Macro",
      src: "/images/photography/floral-macro.png",
      alt: "Close-up floral macro photograph after monsoon rain",
      exif: "MACRO · 1/120s · f/2.2",
      width: 800,
      height: 600,
    },
  ],
  healthTargets: [
    {
      name: "aegis.codeprnv.org",
      url: "https://aegis.codeprnv.org",
      role: "OCI / AWS EC2",
    },
    {
      name: "validus.codeprnv.org",
      url: "https://validus.codeprnv.org",
      role: "Python OpenAPI",
    },
  ],
};

export const siteConfig = SiteConfigSchema.parse(rawSiteConfig);
