import type { User } from "@supabase/supabase-js";
import { LandingNav } from "./landing-nav";
import { LandingHero } from "./landing-hero";
import { OurMission } from "./landing-our-mission";
import { LandingWhoWeAre } from "./landing-who-we-are";
import { Programs } from "./landing-programs";
import { LandingReport } from "./landing-report";
import { LandingPress } from "./landing-press";
import { LandingMutualAid } from "./landing-mutual-aid";
import { LandingFutureWeDemand } from "./landing-future-we-demand";
import { LandingCtaBlock } from "./landing-cta-block";

export function LandingPage({ user }: { user?: User | null }) {
  return (
    <div className="bg-background">
      <LandingNav user={user} />
      <main>
        <LandingHero />
        <OurMission />
        <LandingWhoWeAre />
        <Programs />
        <LandingMutualAid />
        <section className="scroll-mt-20 border-t border-border bg-white px-4 py-16 md:py-24">
          <div className="mx-auto grid max-w-6xl items-stretch gap-12 lg:grid-cols-2 lg:gap-10">
            <LandingReport />
            <LandingPress />
          </div>
        </section>
        <div className="bg-accent-gold px-4 py-4 text-center">
          <p className="mx-auto max-w-5xl text-lg font-medium leading-relaxed text-black sm:text-xl">
            Join our Bi-weekly{" "}
            <a
              href="https://us02web.zoom.us/meeting/register/jII1PeSRTsWRNonINt9LXQ"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-primary-orange underline underline-offset-2 hover:text-primary-orange-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-orange"
            >
              Orientation Meeting
              <span className="sr-only"> (opens in a new tab)</span>
            </a>{" "}
            for Interested New Members
          </p>
        </div>
        <LandingFutureWeDemand />
        <LandingCtaBlock />
      </main>
    </div>
  );
}
