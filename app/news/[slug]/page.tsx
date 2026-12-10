import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import styles from "./report.module.css";
import { ArrowLeft, Calendar, Tag, User } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { LandingNav } from "@/components/landing/landing-nav";
import { LandingFooter } from "@/components/landing/landing-footer";
import { getArticleJsonLd } from "@/lib/article-json-ld";
import { ARTICLES, getArticleBySlug } from "@/lib/news";
import { canonicalPath, OG_IMAGE, serializeJsonLd } from "@/lib/seo";
import { ArticleBody } from "@/components/news/article-body";

export async function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.excerpt,
    alternates: canonicalPath(`/news/${slug}`),
    openGraph: {
      type: "article",
      title: article.title,
      description: article.excerpt,
      publishedTime: article.datePublished,
      images: [OG_IMAGE],
    },
  };
}

const CATEGORY_COLORS: Record<string, string> = {
  "Policy & Advocacy": "bg-accent-blue/10 text-accent-blue",
  "Campaign Update": "bg-primary-orange/10 text-primary-orange",
  Community: "bg-accent-green/10 text-accent-green",
  Resources: "bg-accent-gold/10 text-[#9a7234]",
  Research: "bg-dark-blue/10 text-dark-blue",
  Announcement: "bg-primary-orange/10 text-primary-orange",
};

function ComingSoon({ article }: { article: { title: string; excerpt: string } }) {
  return (
    <div className="rounded-xl border border-border bg-warm-beige px-8 py-16 text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-primary-orange">
        Full article
      </p>
      <h2 className="mx-auto mt-3 max-w-xl font-bebas text-2xl text-dark-blue sm:text-3xl">
        {article.title}
      </h2>
      <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-muted-foreground">
        {article.excerpt}
      </p>
      <p className="mt-8 text-sm text-muted-foreground">
        Full text coming soon. Check back or{" "}
        <Link href="/#newsletter" className="font-medium text-primary-orange underline underline-offset-2 hover:text-primary-orange-hover">
          subscribe to our newsletter
        </Link>{" "}
        to be notified.
      </p>
    </div>
  );
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const categoryColor =
    CATEGORY_COLORS[article.category] ?? "bg-muted text-muted-foreground";

  const related = ARTICLES.filter(
    (a) => a.slug !== article.slug && a.category === article.category
  ).slice(0, 2);

  const articleJsonLd = getArticleJsonLd(article);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleJsonLd) }}
      />
      <LandingNav user={user ?? undefined} />

      <main className={article.reportCover ? `flex-1 ${styles.report}` : "flex-1"}>
        {/* Article header */}
        <header className={article.reportCover ? styles.hero : "border-b border-border/40 bg-muted/30 px-4 py-14 md:py-20"}>
          <div className={article.reportCover ? styles.heroInner : "mx-auto max-w-3xl"}>
            <div>
              <Link
                href="/news"
                className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-primary-orange"
              >
                <ArrowLeft className="size-4" />
                Back to News
              </Link>

              <div className="flex flex-wrap items-center gap-3">
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${categoryColor}`}
                >
                  <Tag className="size-3" />
                  {article.category}
                </span>
                <span className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Calendar className="size-3" />
                  {article.date}
                </span>
              </div>

              <h1 className="mt-4 font-bebas text-4xl leading-tight tracking-wide text-dark-blue sm:text-5xl md:text-6xl">
                {article.title}
              </h1>

              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                {article.excerpt}
              </p>

              <div className="mt-6 flex items-center gap-2 border-t border-border/40 pt-6">
                <span className="flex size-8 items-center justify-center rounded-full bg-muted">
                  <User className="size-4 text-muted-foreground" />
                </span>
                <span className="text-sm text-muted-foreground">{article.author}</span>
              </div>
            </div>
            {article.reportCover && (
              <Image
                className={styles.cover}
                src={article.reportCover.src}
                alt={article.reportCover.alt}
                width={619}
                height={800}
                sizes="(min-width: 820px) 270px, 165px"
                preload
              />
            )}
          </div>
        </header>

        {/* Article body */}
        <div className="px-4 py-12 md:py-16">
          <div className="mx-auto max-w-3xl">
            {article.body ? (
              <ArticleBody sections={article.body} />
            ) : (
              <ComingSoon article={article} />
            )}
          </div>
        </div>

        {/* Related articles */}
        {related.length > 0 && (
          <div className="border-t bg-white px-4 py-12">
            <div className="mx-auto max-w-3xl">
              <h2 className="font-bebas text-2xl text-dark-blue sm:text-3xl">
                Related Updates
              </h2>
              <ul className="mt-4 space-y-4">
                {related.map((rel) => (
                  <li key={rel.slug}>
                    <Link
                      href={`/news/${rel.slug}`}
                      className="group flex flex-col gap-1 rounded-xl border border-border bg-card p-5 shadow-sm transition-shadow hover:shadow-md"
                    >
                      <span className="text-xs text-muted-foreground">
                        {rel.date}
                      </span>
                      <span className="font-bebas text-xl text-dark-blue group-hover:text-primary-orange sm:text-2xl">
                        {rel.title}
                      </span>
                      <span className="text-sm leading-relaxed text-muted-foreground">
                        {rel.excerpt}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </main>

      <LandingFooter />
    </div>
  );
}
