import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function NewsletterCta() {
  return (
    <div className="rounded-xl bg-primary-orange px-6 py-10 text-center text-white md:px-12">
      <h3 className="font-bebas text-3xl tracking-wide sm:text-4xl">
        Stay in the Loop
      </h3>
      <p className="mx-auto mt-2 max-w-xl text-base text-white/80">
        Subscribe to our newsletter and get updates on campaigns, events,
        resources, layoff statistics, and labor news. Better yet, join our Newsletter team, and help us be thought leaders in this space.
      </p>
      <Link
        href="/#newsletter"
        className="mt-6 inline-flex items-center gap-2 rounded-md bg-white px-6 py-2.5 text-sm font-semibold text-primary-orange transition-colors hover:bg-white/90"
      >
        Subscribe
        <ArrowRight className="size-4" />
      </Link>
    </div>
  );
}
