import { PdfViewer } from "@/components/shared/pdf-viewer";
import type { ProgramConvening, ProgramScheduleLink } from "@/lib/program-pages";

const linkClassName =
  "font-medium text-primary-orange underline underline-offset-2 hover:text-primary-orange-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-orange";

function escapePattern(text: string) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function LinkedText({ text, links }: { text: string; links: ProgramScheduleLink[] }) {
  const pattern = new RegExp(`(${links.map((link) => escapePattern(link.label)).join("|")})`);

  return text.split(pattern).map((part, index) => {
    const link = links.find((item) => item.label === part);
    if (!link) return part;

    return (
      <a
        key={link.href}
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
        className={linkClassName}
      >
        {part}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  });
}

export function DcConvenings({ convenings }: { convenings: ProgramConvening[] }) {
  return (
    <section aria-labelledby="dc-convenings" className="space-y-8">
      <h2 id="dc-convenings" className="font-bebas text-3xl text-dark-blue sm:text-4xl">
        D.C. Convenings
      </h2>
      {convenings.map((convening) => (
        <div key={convening.title} className="space-y-4">
          <h3 className="text-xl font-semibold text-dark-blue">{convening.title}</h3>
          <p className="text-base leading-relaxed text-foreground sm:text-lg">
            {convening.descriptionLinks ? (
              <LinkedText text={convening.description} links={convening.descriptionLinks} />
            ) : (
              convening.description
            )}
          </p>
          {convening.document && (
            <>
              <p className="text-base leading-relaxed text-foreground sm:text-lg">
                {convening.document.intro}
              </p>
              <PdfViewer
                href={convening.document.src}
                title={convening.document.title}
                className="aspect-[612/792] h-auto w-full max-w-lg rounded-lg border border-border bg-white"
              />
              <p className="text-base">
                <a
                  href={convening.document.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClassName}
                >
                  Open the letter
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </p>
            </>
          )}
          {convening.articles && (
            <ul className="grid gap-8 pt-2 md:grid-cols-2">
              {convening.articles.map((article) => (
                <li
                  key={article.href}
                  className="min-w-0 rounded-lg border border-border bg-white p-6 shadow-sm"
                >
                  <p className="text-xs font-semibold uppercase tracking-wide text-primary-orange">
                    {article.event}
                  </p>
                  <p className="mt-3 text-lg font-semibold leading-snug">
                    <a href={article.href} target="_blank" rel="noopener noreferrer" className={linkClassName}>
                      {article.headline}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">{article.outlet}</p>
                  <blockquote className="mt-4 border-t border-border pt-4 text-base leading-relaxed text-foreground">
                    “{article.excerpt}”
                  </blockquote>
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </section>
  );
}
