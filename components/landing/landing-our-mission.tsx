import Link from "next/link";
import { RotatingMissionPhrase } from "./rotating-mission-phrase";

export function OurMission() {
  return (
    <section
      id="mission"
      className="scroll-mt-20 bg-dark-blue text-white"
    >
      <div className="bg-accent-gold px-4 py-4 text-center text-dark-blue">
        <p className="mx-auto max-w-5xl text-base font-medium leading-relaxed sm:text-lg">
          Are you currently unemployed?{" "}
          <span className="font-bold">You don&apos;t have to face this alone.</span>
          <span className="block">
            Read our{" "}
            <Link
              href="/resources/layoff-guide"
              className="font-bold text-primary-orange underline underline-offset-2 hover:text-primary-orange-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-orange"
            >
              Layoff Resource Guide
            </Link>{" "}
            and attend an Orientation Session for community support.
          </span>
        </p>
      </div>
      <div className="mx-auto max-w-5xl px-4 py-16 md:py-24">
        <h2 className="text-center mx-auto max-w-5xl text-3xl font-sans font-semibold leading-tight tracking-tight sm:text-4xl md:text-5xl">
          Our mission is to build<br /><RotatingMissionPhrase />{" "}in the age of AI
        </h2>
        <div className="mt-12 flex flex-col gap-8 md:flex-row md:items-stretch md:gap-0">
          <div className="flex-1 md:pr-8">
            <h3 className="border-l-4 border-accent-green pl-4 text-lg font-semibold text-accent-green">
              Community Support
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-white/95 sm:text-base">
              As a tech cooperative, we are worker-owners who build this platform democratically, and provide resources to help laid off and early career workers navigate a changing job
              landscape with community job search tools, layoff crisis support, skill sharing, civic tech projects, and mutual aid.
            </p>
          </div>
          <div className="flex-1 md:pl-8">
            <h3 className="border-l-4 border-primary-orange pl-4 text-lg font-semibold text-primary-orange">
              Advocacy &amp; Policy
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-white/95 sm:text-base">
              We organize to advance &quot;Human-First&quot; AI practices
              to empower workers&apos; voices in decision-making, strengthen our social safety net, and fight for bold policies that ensure equitable access to quality jobs, and a dignified future of
              shared prosperity.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
