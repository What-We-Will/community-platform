import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function LandingMutualAid() {
  return (
    <section className="bg-primary-orange px-4 py-10 text-white md:py-12">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-4xl font-bebas">
          Mutual Aid
        </h2>
        <p className="mt-4 text-sm leading-relaxed opacity-95 md:text-base">
          We are building a
          culture of sharing and reciprocity between members. The framework is
          solidarity, not charity. In a moment of uncertainty, white collar workers
          historically excluded from traditional union representation are
          recognizing our shared strength as workers.
        </p>
        <p className="mt-4 text-sm leading-relaxed opacity-95 md:text-base">
          The charity-based model assumes a one-directional flow of resources, but we are also powerful resources for one another. Mutual aid is a system of giving and receiving that builds meaningful
          relationships and democratic practice. <strong>Your participation and unique contributions are
          what makes this project valuable for everyone.</strong> We highlight the skills of experienced
          workers while striving to provide mentorship to entry-level workers, especially those from diverse backgrounds and nontraditional training paths.
        </p>
        <div className="mt-6 flex justify-center">
          <Link
            href="/about-us/impact-report"
            className="inline-flex items-center gap-2 rounded-md bg-white px-6 py-2.5 text-sm font-semibold text-primary-orange transition-colors hover:bg-white/90"
          >
            Read our 2026 Annual Impact Report
            <ArrowRight className="size-4" />
          </Link>
        </div>
        {/* <div className="mt-8 flex justify-center">
          <Button
            size="lg"
            variant="outline"
            className="border-2 border-white/80 bg-transparent text-white hover:bg-white/10 hover:text-white"
            asChild
          >
            <Link href="/contribute">Contribute to a fund</Link>
          </Button>
        </div> */}
      </div>
    </section>
  );
}
