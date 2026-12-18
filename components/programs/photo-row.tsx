import type { CSSProperties } from "react";
import Image from "next/image";
import type { ProgramImage } from "@/lib/program-pages";

/**
 * Photos stacked full width on mobile; side by side at equal height from `sm` up,
 * where each column's width follows its aspect ratio.
 */
export function PhotoRow({ photos }: { photos: ProgramImage[] }) {
  return (
    <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-start">
      {photos.map((photo) => (
        <Image
          key={photo.src}
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          style={{ "--photo-ratio": photo.width / photo.height } as CSSProperties}
          className="h-auto w-full min-w-0 rounded-lg border border-border bg-warm-beige sm:w-auto sm:flex-[var(--photo-ratio)_1_0%]"
          sizes="(min-width: 640px) 450px, 100vw"
        />
      ))}
    </div>
  );
}
