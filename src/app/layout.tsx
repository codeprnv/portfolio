import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { CommandProvider } from "@/components/chrome/CommandProvider";
import { TopNav } from "@/components/chrome/TopNav";
import { FooterCta } from "@/components/chrome/FooterCta";
import { StatusBar } from "@/components/chrome/StatusBar";
import { SplashScreen } from "@/components/chrome/SplashScreen";
import { CommandPalette } from "@/components/chrome/CommandPalette";
import { DesignTokensModal } from "@/components/chrome/DesignTokensModal";
import { AppToaster } from "@/components/ui/Toaster";
import { getAllProjects, getSiteConfig } from "@/lib/content";
import { buildCommandRegistry } from "@/lib/commands";
import { cn } from "@/lib/utils";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://codeprnv.org"),
  title: "Pranav Pradhan — codeprnv.org",
  description:
    "Backend-leaning full-stack developer & systems builder. Distributed microservices, self-hosted infrastructure, and enterprise workflow automation.",
  openGraph: {
    type: "website",
    siteName: "codeprnv.org",
    url: "https://codeprnv.org",
    title: "Pranav Pradhan — codeprnv.org",
    description:
      "Backend-leaning full-stack developer & systems builder. Distributed microservices, self-hosted infrastructure, and enterprise workflow automation.",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pranav Pradhan — codeprnv.org",
    description:
      "Backend-leaning full-stack developer & systems builder. Distributed microservices, self-hosted infrastructure, and enterprise workflow automation.",
  },
};

export default function RootLayout({ children, modal }: LayoutProps<"/">) {
  const projects = getAllProjects();
  const siteConfig = getSiteConfig();
  const commands = buildCommandRegistry(projects, siteConfig);

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(GeistSans.variable, GeistMono.variable, "h-full antialiased")}
    >
      <body className="flex min-h-full flex-col bg-[var(--bg-canvas)] font-sans text-[var(--text-primary)]">
        <NuqsAdapter>
          <ThemeProvider>
            <MotionProvider>
              <CommandProvider commands={commands} siteConfig={siteConfig}>
                <SplashScreen />
                <TopNav />
                <div className="flex-1">{children}</div>
                {modal}
                <FooterCta />
                <StatusBar />
                <CommandPalette />
                <DesignTokensModal />
                <AppToaster />
              </CommandProvider>
            </MotionProvider>
          </ThemeProvider>
        </NuqsAdapter>
      </body>
    </html>
  );
}
