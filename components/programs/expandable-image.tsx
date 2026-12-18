"use client";

import Image from "next/image";
import { Expand } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import type { ProgramImage } from "@/lib/program-pages";

export function ExpandableImage({ image }: { image: ProgramImage }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          className="group block w-full cursor-pointer rounded-lg text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-orange"
        >
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            className="h-auto w-full rounded-lg border border-border bg-warm-beige transition-colors group-hover:border-primary-orange group-hover:shadow-md"
            sizes="(min-width: 768px) 768px, 100vw"
          />
          <span className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-primary-orange underline-offset-2 group-hover:underline">
            <Expand className="size-4" aria-hidden />
            Click to view full width
          </span>
        </button>
      </DialogTrigger>
      <DialogContent className="w-[calc(100vw-2rem)] max-w-none gap-0 overflow-hidden bg-white p-4 pt-12 sm:max-w-[calc(100vw-2rem)]">
        <DialogTitle className="sr-only">{image.alt}</DialogTitle>
        <DialogDescription className="sr-only">Enlarged view of the image.</DialogDescription>
        <Image
          src={image.src}
          alt=""
          width={image.width}
          height={image.height}
          className="h-auto w-full"
          sizes="100vw"
        />
      </DialogContent>
    </Dialog>
  );
}
