import Image from "next/image";
import type { ProgramImage } from "@/lib/program-pages";

/** Photos side by side at equal height: each column's width follows its aspect ratio. */
export function PhotoRow({ photos }: { photos: ProgramImage[] }) {
  return (
    <div className="mt-6 flex items-start gap-3 sm:gap-4">
      {photos.map((photo) => (
        <Image
          key={photo.src}
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          style={{ flex: `${photo.width / photo.height} 1 0%` }}
          className="h-auto min-w-0 rounded-lg border border-border bg-warm-beige"
          sizes="(min-width: 768px) 450px, 60vw"
        />
      ))}
    </div>
  );
}
