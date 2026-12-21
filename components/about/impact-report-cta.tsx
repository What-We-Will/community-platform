import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function ImpactReportCta() {
  return (
    <div className="rounded-xl bg-accent-gold px-6 py-10 text-center text-dark-blue md:px-12">
      <h2 className="font-bebas text-3xl tracking-wide sm:text-4xl">
        Annual Impact Report 2026
      </h2>
      <p className="mx-auto mt-2 max-w-xl text-base text-dark-blue/80">
        See our 2026 wins &amp; milestones, and our 2027 priorities.
      </p>
      <Link
        href="/about-us/impact-report"
        className="mt-6 inline-flex items-center gap-2 rounded-md bg-dark-blue px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-dark-blue/90"
      >
        Read our Annual Impact Report
        <ArrowRight className="size-4" />
      </Link>
    </div>
  );
}
