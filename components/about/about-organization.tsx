import Link from "next/link";

const citationClassName =
  "font-medium text-primary-orange underline underline-offset-2 hover:text-primary-orange-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-orange";

function Citation({ href, children }: { href: string; children: string }) {
  return (
    <Link href={href} target="_blank" rel="noopener noreferrer" className={citationClassName}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </Link>
  );
}

export function AboutOrganization() {
  return (
    <section className="bg-white px-4 py-16 md:py-24">
      <div className="mx-auto max-w-4xl">
        <h2 className="font-bebas text-3xl text-dark-blue sm:text-4xl md:text-5xl">
          Why we organize
        </h2>
        <div className="mt-8 space-y-6 text-muted-foreground">
          <p className="text-base leading-relaxed sm:text-lg">
            <strong className="text-foreground">The future of A.I. is not inevitable. As workers, <u>we will</u> shape it together.</strong>
          </p>
          <p>
            The speed of A.I. skill improvement is rapidly accelerating at an alarming rate. There are not enough safeguards in place to protect workers, who deserve a meaningful voice in technology decisions made in our workplaces, and regulations on A.I. to protect users and society. There is no policy plan to protect workers from mass unemployment. We need stronger labor protections and better social safety net. And we need to <u>slow it down</u>!
          </p>
          <ul className="list-disc space-y-4 pl-5 text-sm leading-relaxed">
            <li>
              Through November 2026, U.S. employers announced 692,510 job cuts, with 142,393 attributed directly to AI, up from 54,836 in all of 2025.{" "}
              <Citation href="https://www.challengergray.com/blog/challenger-report-november-2026-job-cut-plans-rise-71/">
                Challenger, Gray &amp; Christmas, November 2026
              </Citation>
              {"; "}
              <Citation href="https://www.challengergray.com/wp-content/uploads/2026/01/Challenger-Report-December-2025.pdf">
                2025 year-end report
              </Citation>
              .
            </li>
            <li>
              Beyond layoffs, even more jobs were simply not created due to A.I., especially for entry-level workers.{" "}
              <Citation href="https://digitaleconomy.stanford.edu/publication/canaries-in-the-coal-mine-six-facts-about-the-recent-employment-effects-of-artificial-intelligence/">
                Stanford Digital Economy Lab
              </Citation>
              .
            </li>
            <li>
              Women and workers of color are overrepresented in mass layoffs and the jobs most vulnerable to A.I.{" "}
              <Citation href="https://nationalpartnership.org/report/ai-emerging-risks-for-women-workers/">
                National Partnership for Women &amp; Families
              </Citation>
              .
            </li>
            <li>
              Software engineers, journalists, creatives, call center workers, administrative assistants, government workers, and mathematicians are among the first to see A.I. being used to replace tasks we once performed.{" "}
              <Citation href="https://www.anthropic.com/research/labor-market-impacts">
                Anthropic Economic Index
              </Citation>
              .
            </li>
            <li>
              Our own policy research paper with Tech Equity shows that working conditions are rapidly deteriorating, and worker power is being undermined.{" "}
              <Citation href="https://techequity.us/2026/12/07/tech-workers-speak-out/">
                What We Will & Tech Equity </Citation>
              .
            </li>
          </ul>
          <p>
            Furthermore, we believe that the concentration of wealth and power among Silicon Valley tech elites is a danger to our democracy. We join communities harmed by data centers, teachers and students confronting A.I. in schools, and gig workers subject to automated decision systems. Together, we are part of a broader movement to win democratic control of A.I. development and stop A.I. from further becoming a tool of oppression.
          </p>
          <div className="rounded-r-xl border-l-4 border-primary-orange bg-warm-beige px-6 py-5">
            <p className="text-base leading-relaxed text-dark-blue">
              Knowledge workers are experiencing what manufacturing and agricultural workers have been facing for decades, with few institutional supports to navigate this technological transition. <strong>We believe that no worker should have to bear the costs of automation alone.</strong> The worst predicted harms of A.I. are not inevitable. While business adoption is currently slower than model capabilities, we can&apos;t afford to wait for mass unemployment before we mobilize. We have a narrow window to build worker power, strengthen social safety nets, and organize for legal, institutional, and cultural change.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
