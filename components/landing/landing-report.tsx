import { PdfViewer } from "@/components/shared/pdf-viewer";

const REPORT_HREF = "/reports/tech-workers-speak-out.pdf";

export function LandingReport() {
  return (
    <section aria-labelledby="policy-paper-heading" className="flex h-full flex-col">
      <h2
        id="policy-paper-heading"
        className="text-center font-bebas text-4xl text-dark-blue md:text-5xl"
      >
        Tech Workers Speak Out
      </h2>
      <p className="mt-2 text-center text-muted-foreground">
        Our participatory action research report surveying 370+ workers in collaboration with Tech Equity. Published December 2026.
      </p>
      <div className="relative -mx-4 mt-8 min-h-80 flex-1 overflow-hidden border border-border bg-background md:mx-0 md:rounded-lg">
          <PdfViewer
            href={REPORT_HREF}
            title="Tech Workers Speak Out: Anxious and Overworked in the Age of AI"
            className="absolute inset-0 h-full w-full border-0"
          />
        </div>
      <p className="mt-4 text-center text-sm text-muted-foreground">
          <a
            href={REPORT_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-primary-orange underline underline-offset-2 hover:text-primary-orange-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-orange"
          >
            Read our paper
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
      </p>
    </section>
  );
}
