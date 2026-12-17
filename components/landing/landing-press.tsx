import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PRESS_ITEMS } from "@/lib/press";

export function LandingPress() {
  return (
    <section id="press" aria-labelledby="press-heading" className="scroll-mt-20">
      <h2
        id="press-heading"
        className="text-center font-bebas text-4xl text-dark-blue md:text-5xl"
      >
        In the Press
      </h2>
      <p className="mt-2 text-center text-muted-foreground">
        Select media coverage of our layoff support and basic income programs for workers
        impacted by AI-driven layoffs.
      </p>

      <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {PRESS_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col rounded-lg border border-border bg-card p-3 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="flex h-5 items-center">
                  <Image
                    src={item.logoSrc}
                    alt={item.logoAlt}
                    width={80}
                    height={20}
                    className="h-4 w-auto max-w-20 object-contain object-left"
                  />
                </div>

                <h3 className="mt-2 flex-1 font-sans text-xs font-semibold leading-snug text-dark-blue transition-colors group-hover:text-primary-orange">
                  {item.title}
                </h3>

                <div className="mt-2 flex items-center justify-between gap-2 border-t border-border pt-2">
                  <span className="text-xs text-muted-foreground">
                    {item.date}
                  </span>
                  <span className="flex items-center gap-0.5 text-xs font-semibold text-primary-orange">
                    Read article
                    <ArrowUpRight
                      className="size-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden
                    />
                  </span>
                </div>
              </a>
            </li>
          ))}
      </ul>
    </section>
  );
}
