import { PdfViewer } from "@/components/shared/pdf-viewer";
import { Button } from "@/components/ui/button";

const SLIDES_HREF =
  "/reports/Orientation%20Slides%20-%20Updated%2012.16.2026.pdf";

export function AboutOrientation() {
  return (
    <section
      aria-labelledby="orientation-heading"
      className="border-b border-border bg-white px-4 py-12 md:py-16"
    >
      <div className="mx-auto max-w-5xl">
        <h2
          id="orientation-heading"
          className="font-bebas text-3xl text-dark-blue sm:text-4xl md:text-5xl"
        >
          Building a Movement of Workers
          <br />
          Against A.I. Displacement
        </h2>
        {/* Narrow window onto the 16:9 slides, 1.6 slides tall (10:9): all of slide 1 plus slide 2 down through its "Our Mission" title. */}
        <div className="-mx-4 mt-8 overflow-hidden border border-border bg-background md:mx-auto md:max-w-2xl md:rounded-lg">
          <PdfViewer
            href={SLIDES_HREF}
            title="Member-Led Worker Center slides, updated December 16, 2026"
            className="aspect-[10/9] w-full border-0"
          />
        </div>
        <p className="mt-4 text-sm text-muted-foreground">
          <a
            href={SLIDES_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-primary-orange underline underline-offset-2 hover:text-primary-orange-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-orange"
          >
            Open our Orientation slides
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </p>
        <div className="mt-6 flex justify-center">
          <Button
            size="lg"
            className="h-auto w-fit max-w-full min-w-0 shrink whitespace-normal rounded-lg bg-primary-orange px-8 py-3 text-center text-base font-semibold text-white shadow-md hover:bg-primary-orange-hover"
            asChild
          >
            <a
              href="https://us02web.zoom.us/meeting/register/jII1PeSRTsWRNonINt9LXQ"
              target="_blank"
              rel="noopener noreferrer"
            >
              Join our Bi-weekly Orientation Meetings for New Members
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
