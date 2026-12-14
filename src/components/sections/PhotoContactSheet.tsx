import Image from "next/image";
import type { SiteConfig } from "@/lib/schemas";

interface PhotoContactSheetProps {
  items: SiteConfig["photography"];
}

/**
 * 3-column 4:3 photography contact strip with monochrome-to-color hover reveal and EXIF bar.
 */
export function PhotoContactSheet({ items }: PhotoContactSheetProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {items.map((photo) => (
        <figure
          key={photo.id}
          className="group overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] transition-colors hover:border-[var(--border-strong)]"
        >
          <div className="relative aspect-[4/3] overflow-hidden bg-[var(--bg-hover)]">
            <Image
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              sizes="(max-width: 640px) 100vw, 320px"
              className="h-full w-full object-cover grayscale transition-[filter,transform] duration-300 group-hover:scale-[1.02] group-hover:grayscale-0"
            />
          </div>

          <figcaption className="flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] px-3 py-2">
            <span className="truncate text-xs font-medium text-[var(--text-primary)]">
              {photo.title}
            </span>
            <span className="shrink-0 font-mono text-[11px] text-[var(--text-muted)] tabular-nums">
              {photo.exif}
            </span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
