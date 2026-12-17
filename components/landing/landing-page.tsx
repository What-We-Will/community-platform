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
        <LandingFutureWeDemand />
        <LandingCtaBlock />
      </main>
    </div>
  );
}
