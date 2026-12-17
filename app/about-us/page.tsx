import { createClient } from "@/lib/supabase/server";
import { LandingNav } from "@/components/landing/landing-nav";
import { LandingFooter } from "@/components/landing/landing-footer";
import { AboutHero } from "@/components/about/about-hero";
import { AboutOrientation } from "@/components/about/about-orientation";
import { AboutOrganization } from "@/components/about/about-organization";
import { AboutTeam } from "@/components/about/about-team";
import { AboutAdvisoryBoard } from "@/components/about/about-advisory-board";
import { AboutPartners } from "@/components/about/about-partners";

import type { Metadata } from "next";
import { canonicalPath } from "@/lib/seo";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about What We Will—our mission, our organization, and the people building worker power in the age of AI.",
  alternates: canonicalPath("/about-us"),
};

export default async function AboutPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <LandingNav user={user ?? undefined} />
      <main className="flex-1">
        <AboutHero />
        <AboutOrientation />
        <AboutOrganization />
        <AboutTeam />
        {/* <AboutVolunteers /> */}
        <AboutAdvisoryBoard />
        <AboutPartners />
      </main>
      <LandingFooter />
    </div>
  );
}
