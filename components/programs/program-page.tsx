import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import type { User } from "@supabase/supabase-js";
import { ArrowRight, Check } from "lucide-react";
import { LandingFooter } from "@/components/landing/landing-footer";
import { LandingNav } from "@/components/landing/landing-nav";
import { Button } from "@/components/ui/button";
import { DcConvenings } from "@/components/programs/dc-convenings";
import { ExpandableImage } from "@/components/programs/expandable-image";
import { InstagramReel } from "@/components/programs/instagram-reel";
import { YouTubeEmbed } from "@/components/programs/youtube-embed";
import { PhotoRow } from "@/components/programs/photo-row";
import { ToolScreenshotLink } from "@/components/programs/tool-screenshot-link";
import { LinkedText } from "@/components/shared/linked-text";
import { PdfViewer } from "@/components/shared/pdf-viewer";
import { corePrograms, type ProgramCampaign } from "@/lib/programs";
import type { ProgramImage, ProgramPage, ProgramResourceEmbed, ProgramScheduleCell, ProgramScheduleRow, ProgramSlideSection, ProgramSlidesEmbed, ProgramVideo } from "@/lib/program-pages";

const linkClassName =
  "font-medium text-primary-orange underline underline-offset-2 hover:text-primary-orange-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-orange";

const TECH_WORKERS_COALITION = "Tech Workers Coalition";
const TECH_WORKERS_COALITION_HREF = "https://techworkerscoalition.org";

function LinkedPhrase({ text }: { text: string }) {
  const index = text.indexOf(TECH_WORKERS_COALITION);
  if (index < 0) return text;

  return (
    <>
      {text.slice(0, index)}
      <a
        href={TECH_WORKERS_COALITION_HREF}
        target="_blank"
        rel="noopener noreferrer"
        className={linkClassName}
      >
        {TECH_WORKERS_COALITION}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
      {text.slice(index + TECH_WORKERS_COALITION.length)}
    </>
  );
}

function SlidesEmbed({ embed }: { embed: ProgramSlidesEmbed }) {
  return (
    <div className="relative w-full overflow-hidden rounded-lg border border-border pb-[calc(56.25%+3.5rem)]">
      <iframe
        src={embed.src}
        title={embed.title}
        className="absolute inset-0 h-full w-full border-0"
        allowFullScreen
        allow="fullscreen"
        loading="lazy"
      />
    </div>
  );
}

function DocumentEmbed({ src, title }: { src: string; title: string }) {
  const href = src.split("#")[0];
  const frameClassName =
    "-mx-4 h-[32rem] w-[calc(100%+2rem)] min-w-0 border border-border bg-white md:mx-0 md:w-full md:rounded-lg";
  const frame = href.toLowerCase().includes(".pdf") ? (
    <PdfViewer href={href} title={title} className={frameClassName} />
  ) : (
    <iframe src={src} title={title} className={frameClassName} />
  );

  return <div className="w-full min-w-0">{frame}</div>;
}

function SideBySide({
  heading,
  note,
  children,
}: {
  heading: string;
  note?: string;
  children: ReactNode;
}) {
  const headingId = heading.toLowerCase().replace(/[^a-z0-9]+/g, "-");

  return (
    <section aria-labelledby={headingId} className="mx-auto max-w-6xl px-4">
      <h2 id={headingId} className="font-bebas text-3xl text-dark-blue sm:text-4xl">
        {heading}
      </h2>
      {note && (
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-dark-blue sm:text-base">
          {note}
        </p>
      )}
      <div className="mt-4 grid grid-cols-1 items-start gap-4 md:grid-cols-2 md:gap-6 [&>*]:min-w-0 [&>*]:w-full">
        {children}
      </div>
    </section>
  );
}

function ResourceEmbedBlock({ embed }: { embed: ProgramResourceEmbed }) {
  return (
    <SideBySide heading={embed.heading}>
      <DocumentEmbed src={`${embed.pdfSrc}#view=FitH`} title={embed.pdfTitle} />
      <DocumentEmbed src={embed.article.href} title={embed.article.label} />
    </SideBySide>
  );
}

function SlideImage({ image }: { image: ProgramImage }) {
  return (
    <Image
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      className="h-auto w-full rounded-lg border border-border bg-warm-beige"
      sizes="(min-width: 768px) 768px, 100vw"
    />
  );
}

function ScheduleCell({ cell, className = "" }: { cell?: ProgramScheduleCell; className?: string }) {
  if (!cell) return null;
  if (typeof cell === "string") return cell;

  return (
    <a
      href={cell.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${linkClassName} ${className}`}
    >
      {cell.label.replaceAll("/", "/\u200b")}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
function ScheduleTime({ row }: { row: ProgramScheduleRow }) {
  const link = row.link;
  if (!link) return row.time;

  const index = row.time.indexOf(link.label);
  if (index < 0) return row.time;

  return (
    <>
      {row.time.slice(0, index)}
      <a
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
        className={linkClassName}
      >
        {link.label}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
      {row.time.slice(index + link.label.length)}
    </>
  );
}

function ScheduleTable({
  labelledBy,
  rows,
  columns = { name: "Program", time: "Time" },
}: {
  labelledBy: string;
  rows: ProgramScheduleRow[];
  columns?: { name: string; time: string; extra?: string[] };
}) {
  const extraColumns = columns.extra ?? [];
  const stackOnMobile = extraColumns.length > 0;

  return (
    <>
      {stackOnMobile && (
        <div className="mt-4 space-y-3 md:hidden">
          {rows.map((row) => (
            <article key={row.name} className="rounded-lg border border-border bg-white p-4">
              <h3 className="text-base font-medium text-dark-blue">{row.name}</h3>
              <dl className="mt-3 space-y-3 text-sm">
                <div>
                  <dt className="font-semibold text-dark-blue">{columns.time}</dt>
                  <dd className="mt-0.5 whitespace-pre-line text-foreground">
                    <ScheduleTime row={row} />
                  </dd>
                </div>
                {extraColumns.map((label, extraIndex) => {
                  const cell = row.extra?.[extraIndex];
                  if (!cell) return null;
                  return (
                    <div key={label}>
                      <dt className="font-semibold text-dark-blue">{label}</dt>
                      <dd className="mt-0.5 text-foreground">
                        <ScheduleCell cell={cell} />
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </article>
          ))}
        </div>
      )}
    <div className={`mt-4 overflow-x-auto rounded-lg border border-border ${stackOnMobile ? "hidden md:block" : ""}`}>
      <table aria-labelledby={labelledBy} className="w-full border-collapse text-left text-sm sm:text-base">
        <thead>
          <tr className="bg-dark-blue text-white">
            <th scope="col" className="px-4 py-3 font-semibold">
              {columns.name}
            </th>
            <th scope="col" className={`px-4 py-3 font-semibold ${extraColumns.length ? "" : "w-2/5"}`}>
              {columns.time}
            </th>
            {extraColumns.map((label) => (
              <th key={label} scope="col" className="px-4 py-3 font-semibold">
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={row.name} className={index % 2 === 0 ? "bg-white" : "bg-warm-beige"}>
              <th scope="row" className="border-t border-border px-4 py-3 font-medium text-dark-blue">
                {row.name}
              </th>
              <td className="whitespace-pre-line border-t border-border px-4 py-3 text-foreground">
                <ScheduleTime row={row} />
              </td>
              {extraColumns.map((label, extraIndex) => (
                <td key={label} className="border-t border-border px-4 py-3 text-foreground">
                  <ScheduleCell
                    cell={row.extra?.[extraIndex]}
                    className={label === "Event Program" ? "text-[11px] leading-tight font-normal" : ""}
                  />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    </>
  );
}

function WeProvideBlock({
  items,
  heading = "We Provide for Each Other:",
}: {
  items: string[];
  heading?: string;
}) {
  return (
    <div className="rounded-lg border border-border bg-warm-beige px-5 py-6 sm:px-6">
      <h3 className="text-lg font-semibold text-dark-blue sm:text-xl">
        {heading}
      </h3>
      <ul className="mt-4 list-disc space-y-3 pl-5 text-base leading-relaxed marker:text-dark-blue">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function ActiveCampaigns({ campaigns }: { campaigns: ProgramCampaign[] }) {
  return (
    <div>
      <h2 className="font-bebas text-3xl text-dark-blue sm:text-4xl">Active campaigns</h2>
      <div className="mt-4 grid gap-3 md:grid-cols-3">
        {campaigns.map((campaign) => {
          const inner = (
            <>
              <span className="text-xs font-semibold uppercase tracking-wide text-primary-orange">
                {campaign.location}
              </span>
              <p className="mt-1 font-semibold text-dark-blue">{campaign.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{campaign.status}</p>
              {campaign.href && (
                <span className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-primary-orange">
                  Learn more
                  <ArrowRight className="size-3.5" aria-hidden />
                </span>
              )}
            </>
          );

          return campaign.href ? (
            <Link
              key={campaign.title}
              href={campaign.href}
              className="block rounded-lg border border-border bg-white p-4 transition-colors hover:border-primary-orange/40 hover:bg-primary-orange/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-orange"
            >
              {inner}
            </Link>
          ) : (
            <div key={campaign.title} className="rounded-lg border border-border bg-white p-4">
              {inner}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function TheoryOfChangeText({ text }: { text: string }) {
  const phrase = "Theory of Change";
  const index = text.indexOf(phrase);
  if (index < 0) return text;

  return (
    <>
      {text.slice(0, index)}
      <Link href="/about-us#our-mission" className={linkClassName}>
        {phrase}
      </Link>
      {text.slice(index + phrase.length)}
    </>
  );
}

function ClosingText({ text, highlight }: { text: string; highlight?: string }) {
  if (!highlight) return text;
  const index = text.indexOf(highlight);
  if (index < 0) return text;

  return (
    <>
      {text.slice(0, index)}
      <span className="font-bold text-primary-orange">{highlight}</span>
      {text.slice(index + highlight.length)}
    </>
  );
}

function Summary({
  summary,
  link,
}: {
  summary: string;
  link?: { label: string; href: string };
}) {
  if (!link) return summary;
  const index = summary.indexOf(link.label);
  if (index < 0) return summary;

  return (
    <>
      {summary.slice(0, index)}
      <Link
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
        className={linkClassName}
      >
        {link.label}
        <span className="sr-only"> (opens in a new tab)</span>
      </Link>
      {summary.slice(index + link.label.length)}
    </>
  );
}

const dividerClassName = "border-t border-border pt-10";

function ProgramSection({
  section,
  divided = false,
}: {
  section: ProgramSlideSection;
  divided?: boolean;
}) {
  const headingId = section.heading.toLowerCase().replace(/[^a-z0-9]+/g, "-");

  return (
    <div className={divided ? dividerClassName : undefined}>
      <h2 id={headingId} className="scroll-mt-24 font-bebas text-3xl text-dark-blue sm:text-4xl">
        {section.headingHref ? (
          <a
            href={section.headingHref}
            target="_blank"
            rel="noopener noreferrer"
            className="underline-offset-4 hover:text-primary-orange hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-orange"
          >
            {section.heading}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        ) : (
          section.heading
        )}
      </h2>
      {section.intro && (
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          {section.intro}
        </p>
      )}
      {section.image && (
        <div className="mt-6">
          {section.imageHref ? (
            <a
              href={section.imageHref}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-lg transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-orange"
            >
              <SlideImage image={section.image} />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : (
            <SlideImage image={section.image} />
          )}
        </div>
      )}
      {section.schedule && (
        <ScheduleTable
          labelledBy={headingId}
          rows={section.schedule}
          columns={section.scheduleColumns}
        />
      )}
      {section.items && (
        <ul className="mt-4 space-y-3">
          {section.items.map((item) => {
            const billMatch = item.match(/^((AB|SB) \d+)(.*)/);
            return (
              <li key={item} className="flex gap-3 text-base leading-relaxed">
                <Check className="mt-1 size-4 shrink-0 text-primary-orange" aria-hidden />
                <span>
                  {billMatch ? <><strong>{billMatch[1]}</strong>{billMatch[3]}</> : item}
                </span>
              </li>
            );
          })}
        </ul>
      )}
      {section.instagramReel && (
        <InstagramReel
          permalink={section.instagramReel.permalink}
          title={section.instagramReel.title}
        />
      )}
      {section.paragraphs?.map((paragraph) => (
        <p key={paragraph} className="mt-4 text-base leading-relaxed">
          {section.paragraphLinks ? (
            <LinkedText text={paragraph} links={section.paragraphLinks} />
          ) : (
            paragraph
          )}
        </p>
      ))}
      {section.photos && <PhotoRow photos={section.photos} />}
      {section.infoLink && (
        <p className="mt-4 text-base leading-relaxed">
          {section.infoLink.before}{" "}
          <a
            href={section.infoLink.href}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClassName}
          >
            {section.infoLink.href}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </p>
      )}
    </div>
  );
}

function SkillshareBand({
  videos,
  heading = "Previous Skillshares Led by Our Members",
}: {
  videos: ProgramVideo[];
  heading?: string;
}) {
  return (
    <section id="skillshares" className="w-full scroll-mt-24 bg-primary-orange px-4 py-8 text-white sm:px-6 md:py-10">
      <div className="mx-auto w-full max-w-2xl">
        <h3 className="text-xl font-semibold sm:text-2xl">{heading}</h3>
        <div
          className={`mt-5 grid w-full grid-cols-1 gap-4 ${videos.length > 1 ? "md:grid-cols-2 md:gap-6" : ""}`}
        >
          {videos.map((video) => (
            <YouTubeEmbed key={video.youtubeId} video={video} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProgramPageView({
  user,
  page,
}: {
  user?: User | null;
  page: ProgramPage;
}) {
  const program = corePrograms.find((item) => item.id === page.coreProgramId);
  if (!program) return null;

  const skillshareVideos = page.skillshareVideos ?? [];
  const aiCommonsIndex = skillshareVideos.length
    ? page.sections.findIndex((section) => section.heading === "AI Commons Project")
    : -1;
  const leadingSections = aiCommonsIndex === -1 ? page.sections : page.sections.slice(0, aiCommonsIndex);
  const trailingSections = aiCommonsIndex === -1 ? [] : page.sections.slice(aiCommonsIndex);
  const showTeamWork =
    program.highlights.length > 0 &&
    page.slug !== "layoff-support" &&
    !page.sections.some((section) => section.heading === "AI Commons Project");

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <LandingNav user={user ?? undefined} />
      <main className="flex-1">
        <section className="bg-dark-blue px-4 py-16 text-white md:py-24">
          <div className="mx-auto max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-accent-gold">
              Our Programs
            </p>
            <h1 className="mt-3 font-bebas text-4xl tracking-wide sm:text-5xl md:text-6xl">
              {page.title}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-white/90 sm:text-xl">
              {program.tagline}
            </p>
          </div>
        </section>

        <section className="bg-white">
          <div className={`mx-auto max-w-3xl space-y-10 px-4 pt-12 md:pt-16 ${skillshareVideos.length > 0 ? "pb-10 md:pb-12" : ""}`}>
            {page.intro ? (
              <div className="space-y-4 text-base leading-relaxed text-foreground sm:text-lg">
                {page.intro.map((paragraph) => (
                  <p key={paragraph}>
                    <LinkedPhrase text={paragraph} />
                  </p>
                ))}
              </div>
            ) : (
              <p className="text-base leading-relaxed text-foreground sm:text-lg">
                <Summary summary={program.summary} link={program.summaryLink} />
              </p>
            )}

            {page.leadImage && <SlideImage image={page.leadImage} />}

            {page.photos?.map((image) => (
              <SlideImage key={image.src} image={image} />
            ))}

            {program.campaigns && program.campaigns.length > 0 && (
              <ActiveCampaigns campaigns={program.campaigns} />
            )}

            {page.convenings && (
              <div className={page.dividedSections ? dividerClassName : undefined}>
                <DcConvenings convenings={page.convenings} />
              </div>
            )}

            {page.documentEmbed && (
              <PdfViewer
                href={page.documentEmbed.src}
                title={page.documentEmbed.title}
                className="aspect-[612/792] h-auto w-full rounded-lg border border-border bg-white"
              />
            )}

            {page.compactDocument && (
              <div className="pt-10">
                <h2 className="font-bebas text-3xl text-dark-blue sm:text-4xl">
                  {page.compactDocument.heading}
                </h2>
                <div className="mt-4 grid items-center gap-6 md:grid-cols-2">
                  <div className="text-base leading-relaxed text-foreground sm:text-lg">
                    <p>
                      <a
                        href={page.compactDocument.articleHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold text-primary-orange underline underline-offset-2 hover:text-primary-orange-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-orange"
                      >
                        {page.compactDocument.title}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>{" "}
                      {page.compactDocument.afterTitle}
                    </p>
                    <p className="mt-6">{page.compactDocument.description}</p>
                  </div>
                  <iframe
                    src={page.compactDocument.src}
                    title={page.compactDocument.title}
                    loading="lazy"
                    className="h-96 w-full rounded-lg border border-border bg-white"
                  />
                </div>
              </div>
            )}

            {page.slug === "layoff-support" && (
              <div className="flex justify-center">
                <Button
                  size="lg"
                  className="h-auto whitespace-normal rounded-lg bg-primary-orange px-8 py-4 text-center text-base font-semibold text-white shadow-md hover:bg-primary-orange-hover"
                  asChild
                >
                  <Link href="/resources/layoff-guide">Read Our Layoff Resource Guide</Link>
                </Button>
              </div>
            )}

            {page.slug === "layoff-support" && program.highlights.length > 0 && (
              <WeProvideBlock items={program.highlights} />
            )}

            {leadingSections.map((section) => (
              <ProgramSection
                key={section.heading}
                section={section}
                divided={page.dividedSections}
              />
            ))}

            {page.agendaImage && <ExpandableImage image={page.agendaImage} />}

            {aiCommonsIndex !== -1 && program.highlights.length > 0 && (
              <WeProvideBlock items={program.highlights} />
            )}
          </div>

          {page.resourceEmbed && (
            <div className="mt-10 mb-10 md:mb-12">
              <ResourceEmbedBlock embed={page.resourceEmbed} />
            </div>
          )}

          {(page.slidesEmbed || page.slidesVideo) && page.slidesHeading && (
            <div className="mt-10 mb-16 md:mb-20">
              <SideBySide heading={page.slidesHeading} note={page.slidesNote}>
                {page.slidesEmbed && <SlidesEmbed embed={page.slidesEmbed} />}
                {page.slidesVideo && <YouTubeEmbed video={page.slidesVideo} />}
              </SideBySide>
            </div>
          )}

          {skillshareVideos.length > 0 && (
            <SkillshareBand videos={skillshareVideos} heading={page.videoBandHeading} />
          )}

          <div className="mx-auto max-w-3xl space-y-10 px-4 py-12 md:py-16">
            {trailingSections.map((section) => (
              <ProgramSection key={section.heading} section={section} />
            ))}

            {page.toolLink && <ToolScreenshotLink tool={page.toolLink} />}

            {showTeamWork && (
              <div className={page.dividedSections ? dividerClassName : undefined}>
                <WeProvideBlock heading="Our Team's Work" items={program.highlights} />
              </div>
            )}

            {(page.closingNote || page.closing) && (
              <div className="space-y-4">
                {page.closingNote && (
                  <p className="text-base leading-relaxed text-foreground sm:text-lg">
                    <TheoryOfChangeText text={page.closingNote} />
                  </p>
                )}
                {page.closingNote && page.closing && <hr className="border-border" />}
                {page.closing && (
                  <p className="text-2xl font-semibold leading-relaxed text-dark-blue sm:text-3xl">
                    <ClosingText text={page.closing} highlight={page.closingHighlight} />
                  </p>
                )}
              </div>
            )}

            <p className="text-sm text-muted-foreground">
              <Link href="/#programs" className={linkClassName}>
                Back to Our Programs
              </Link>
            </p>
          </div>
        </section>
      </main>
      <LandingFooter />
    </div>
  );
}
