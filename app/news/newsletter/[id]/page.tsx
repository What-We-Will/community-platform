import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { readFileSync, existsSync } from "fs";
import { join } from "path";
import { createClient } from "@/lib/supabase/server";
import { LandingNav } from "@/components/landing/landing-nav";
import { LandingFooter } from "@/components/landing/landing-footer";
import { NewsSubnav } from "@/components/news/news-subnav";
import { canonicalPath } from "@/lib/seo";

type NewsletterEntry = {
  id: string;
  subject: string;
  sentDate: string;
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

export async function generateStaticParams() {
  return loadIndex()
    .filter((m) => m.hasHtml)
    .map((m) => ({ id: m.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const entry = loadIndex().find((m) => m.id === id);
  if (!entry) return {};
  return {
    title: entry.subject,
    alternates: canonicalPath(`/news/newsletter/${id}`),
  };
}

export default async function NewsletterDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const entry = loadIndex().find((m) => m.id === id);
  if (!entry?.hasHtml) notFound();

  const htmlPath = join(process.cwd(), "content", "newsletters", `${id}.html`);
  const html = readFileSync(htmlPath, "utf8");

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <LandingNav user={user ?? undefined} />
      <main className="flex-1">
        <section className="relative overflow-hidden bg-dark-blue px-4 py-10 text-white">
          <div className="mx-auto max-w-3xl">
            <p className="text-sm text-white/60">{formatDate(entry.sentDate)}</p>
            <h1 className="mt-2 font-bebas text-3xl tracking-wide text-white sm:text-4xl md:text-5xl">
              {entry.subject}
            </h1>
          </div>
        </section>
        <NewsSubnav />
        <section className="mx-auto max-w-3xl px-4 py-12 md:py-16">
          <div
            className="newsletter-body prose max-w-none"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        </section>
      </main>
      <LandingFooter />
    </div>
  );
}
