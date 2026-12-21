import Image from "next/image";
import { ExternalLink } from "lucide-react";
import type { ProgramToolLink } from "@/lib/program-pages";

export function ToolScreenshotLink({ tool }: { tool: ProgramToolLink }) {
  return (
    <div className="pt-10">
      <h2
        id={tool.id}
        className="scroll-mt-24 font-bebas text-3xl text-dark-blue sm:text-4xl"
      >
        {tool.heading}
      </h2>
      {tool.description && (
        <p className="mt-4 text-base leading-relaxed text-foreground sm:text-lg">
          {tool.description}
        </p>
      )}
      <a
        href={tool.href}
        target="_blank"
        rel="noopener noreferrer"
        className="group mt-4 block rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-orange"
      >
        <Image
          src={tool.image.src}
          alt={tool.image.alt}
          width={tool.image.width}
          height={tool.image.height}
          className="h-auto w-full rounded-lg border border-border bg-white transition-colors group-hover:border-primary-orange group-hover:shadow-md"
          sizes="(min-width: 768px) 768px, 100vw"
        />
        <span className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-primary-orange underline-offset-2 group-hover:underline">
          <ExternalLink className="size-4" aria-hidden />
          Click to open the {tool.heading}
          <span className="sr-only"> (opens in a new tab)</span>
        </span>
      </a>
    </div>
  );
}
