import { writeFile } from "node:fs/promises";
import { join } from "node:path";
import { chromium } from "playwright";
import { withNextServer } from "./server-harness";

function countPdfPages(pdfBuffer: Buffer): number {
  const text = pdfBuffer.toString("latin1");
  const pagesCountMatch = /\/Type\s*\/Pages[\s\S]*?\/Count\s+(\d+)/.exec(text);
  if (pagesCountMatch?.[1]) {
    return Number(pagesCountMatch[1]);
  }
  const leafPages = text.match(/\/Type\s*\/Page\b(?!s)/g);
  return leafPages?.length ?? 0;
}

async function main() {
  const outputPath = join(process.cwd(), "public/Pranav_Pradhan_Resume.pdf");

  await withNextServer("/resume", async (baseUrl) => {
    const browser = await chromium.launch({ headless: true });
    try {
      const page = await browser.newPage({
        viewport: { width: 1280, height: 900 },
      });

      await page.goto(`${baseUrl}/resume`, { waitUntil: "networkidle" });
      await page.emulateMedia({ media: "print" });
      await page.evaluate(() => document.fonts.ready);

      const pdfBuffer = await page.pdf({
        format: "A4",
        printBackground: true,
        preferCSSPageSize: true,
      });

      const pageCount = countPdfPages(pdfBuffer);
      if (pageCount !== 1) {
        throw new Error(
          `Expected generated A4 resume PDF to be exactly 1 page, got ${pageCount} pages.`
        );
      }

      await writeFile(outputPath, pdfBuffer);
      console.log(
        `Generated ${outputPath} (${pdfBuffer.byteLength} bytes, verified ${pageCount} A4 page).`
      );
    } finally {
      await browser.close();
    }
  });
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
