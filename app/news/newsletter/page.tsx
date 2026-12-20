import type { Metadata } from "next";
import { readFileSync, existsSync } from "fs";
import { join } from "path";
import { Mail } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { LandingNav } from "@/components/landing/landing-nav";
import { LandingFooter } from "@/components/landing/landing-footer";
import { NewsSubnav } from "@/components/news/news-subnav";
import { NewsletterCta } from "@/components/news/newsletter-cta";
import { canonicalPath } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Newsletter",
  description:
    "Past newsletters from What We Will — organizing wins, policy updates, and stories from workers on the front lines.",
  alternates: canonicalPath("/news/newsletter"),
};

type NewsletterEntry = {
  id: string;
  subject: string;
  sentDate: string;
  adminUrl: string;
  hasHtml: boolean;
};

function loadIndex(): NewsletterEntry[] {
  const indexPath = join(process.cwd(), "content", "newsletters", "index.json");
  if (!existsSync(indexPath)) return [];
  return JSON.parse(readFileSync(indexPath, "utf8")) as NewsletterEntry[];
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function NewsletterPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const newsletters = loadIndex();

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <LandingNav user={user ?? undefined} />
      <main className="flex-1">
        <section className="relative overflow-hidden bg-dark-blue px-4 py-16 text-white md:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="font-bebas text-4xl tracking-wide text-white sm:text-5xl md:text-6xl">
              Newsletter
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-white/90 sm:text-xl">
              Past emails from What We Will: organizing wins, policy updates,
              and stories from workers. [API update in progress to link full text to each card.]
            </p>
          </div>
        </section>
        <NewsSubnav />
        <section className="mx-auto max-w-3xl px-4 py-12 md:py-16">
          {newsletters.length === 0 ? (
            <p className="text-muted-foreground">
              No newsletters yet. Run{" "}
              <code className="rounded bg-muted px-1 py-0.5 text-xs">
                npm run sync-newsletters
              </code>{" "}
              to pull from Action Network.
            </p>
          ) : (
            <ul className="space-y-4">
              {newsletters.map((item) => (
                <li key={item.id}>
                  <div className="flex items-start gap-4 rounded-xl border border-border bg-card p-5">
                    <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary-orange/10 text-primary-orange">
                      <Mail className="size-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-semibold text-foreground">{item.subject}</p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {formatDate(item.sentDate)}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
          <div className="mt-12">
            <NewsletterCta />
          </div>
        </section>
      </main>
      <LandingFooter />
    </div>
  );
}
