import { ArrowRight, Linkedin } from "lucide-react";

const LINKEDIN_URL = "https://www.linkedin.com/company/112722755";

export function LinkedInCard() {
  return (
    <section
      aria-label="What We Will on LinkedIn"
      className="flex flex-col items-start gap-4 rounded-xl border border-border bg-card p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between"
    >
      <div className="flex items-start gap-4">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary-orange/10 text-primary-orange">
          <Linkedin className="size-5" aria-hidden />
        </span>
        <div>
          <h2 className="font-bebas text-2xl text-dark-blue sm:text-3xl">Follow Us on LinkedIn</h2>
          <p className="mt-1 text-base text-muted-foreground">
            Get our latest updates, events, and worker stories in your LinkedIn feed.
          </p>
        </div>
      </div>
      <a
        href={LINKEDIN_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex shrink-0 items-center gap-2 rounded-md bg-primary-orange px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-orange-hover"
      >
        Follow on LinkedIn
        <ArrowRight className="size-4" aria-hidden />
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    </section>
  );
}
