import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { LandingNav } from "@/components/landing/landing-nav";
import { LandingFooter } from "@/components/landing/landing-footer";
import { PdfViewer } from "@/components/shared/pdf-viewer";
import { canonicalPath } from "@/lib/seo";

const REPORT_SRC = "/reports/what-we-will-2026-impact-report-summary.pdf";

export const metadata: Metadata = {
  title: "Annual Impact Report 2026",
  description:
    "What We Will's 2026 impact and organizational overview: wins, milestones, how we build worker power, and our 2027 priorities.",
  alternates: canonicalPath("/about-us/impact-report"),
};

export default async function ImpactReportPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <LandingNav user={user ?? undefined} />
      <main className="flex-1">
        <section className="relative overflow-hidden bg-dark-blue px-4 py-16 text-white md:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="font-bebas text-4xl tracking-wide text-white sm:text-5xl md:text-6xl">
              Annual Impact Report 2026
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-white/90 sm:text-xl">
              Our 2026 Wins and Milestones, Lessons Learned, and Priorities for 2027
            </p>
          </div>
        </section>
        <section className="mx-auto max-w-3xl space-y-4 px-4 py-12 md:py-16">
          <p className="text-base leading-relaxed text-muted-foreground">
            Below is a two-page summary of our 2026 Annual Impact Report. The full Annual Report will be added soon.
          </p>
          <PdfViewer
            href={REPORT_SRC}
            title="What We Will 2026 Impact & Organizational Overview"
            fitPage
            className="w-full rounded-lg border border-border bg-warm-beige"
          />
          <p className="text-base">
            <a
              href={REPORT_SRC}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-primary-orange underline underline-offset-2 hover:text-primary-orange-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-orange"
            >
              Open the summary as a PDF
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </p>
        </section>
      </main>
      <LandingFooter />
    </div>
  );
}
