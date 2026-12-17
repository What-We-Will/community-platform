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
          Building a Movement of Workers Against A.I. Displacement
        </h2>
        <div className="mt-8 overflow-hidden rounded-lg border border-border bg-background">
          <iframe
            src={`${SLIDES_HREF}#view=Fit`}
            title="Member-Led Worker Center slides, updated December 16, 2026"
            className="h-screen w-full border-0"
          />
        </div>
        <p className="mt-4 text-sm text-muted-foreground">
          <a
            href={SLIDES_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-primary-orange underline underline-offset-2 hover:text-primary-orange-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-orange"
          >
            Open the orientation slides
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </p>
      </div>
    </section>
  );
}
