import Link from "next/link";

const ADVISOR_COLUMNS = 4;
const ADVISOR_BAR_COLORS = [
  "bg-primary-orange",
  "bg-accent-blue",
  "bg-accent-green",
  "bg-accent-gold",
];

function advisorBarClass(index: number) {
  const row = Math.floor(index / ADVISOR_COLUMNS);
  const column = index % ADVISOR_COLUMNS;
  return ADVISOR_BAR_COLORS[(column + row) % ADVISOR_BAR_COLORS.length];
}

const ADVISORY_BOARD = [
  {
    name: "Helen Y.",
    affiliation: "Tech Workers Coalition (Steering Committee & Education Lead), former Amazon worker",
  },
  {
    name: "Michelle B.",
    affiliation: "Co-Founder of Oracle Workers Collective (What We Will), former Oracle worker",
  },
  {
    name: "Clarissa Redwine",
    affiliation:
      "Tech labor organizer (KickStarters United, Circuit Breakers). Author of Against Tech Oligarchy.",
    href: "https://againsttecholigarchy.com/#authors",
    linkPhrase: "Against Tech Oligarchy",
    linkHref: "https://againsttecholigarchy.com/",
  },
  {
    name: "Jerome Greco",
    affiliation: "Public Defender, Legal Aid Society, Digital Forensics Unit, Anti-Surveillance & Tech/AI Policy",
    href: "https://www.law.columbia.edu/faculty/jerome-greco",
  },
  {
    name: "Tim Newman",
    affiliation:
      "Senior Vice President of Labor Programs at Tech Equity. Former Director of Worker Impact at Coworker.org.",
    href: "https://techequity.us/people/tim-newman/",
  },
  {
    name: "Misha Hadar",
    affiliation: "Communications Workers of America (UCAW Board)",
  },
  {
    name: "Yonatan Miller",
    affiliation:
      "Co-Founder of Berlin Tech Workers Coalition. Transnational Solidarity with Data Workers' Inquiry and Platform Cooperativism Consortium.",
    href: "https://platform.coop/people/yonatan-miller/",
  },
  {
    name: "David A. Lee",
    affiliation: "Senior Policy Advisor for Data & Technology, NY State Executive Chamber",
  },
  {
    name: "Samia Lemfadli",
    affiliation: "Founder/CEO, Change Food for Good, NYC workforce development expert",
    href: "https://changefoodforgood.org/about",
  },
  {
    name: "Andrew Stettner",
    affiliation: "Former (founding) advisor, while Senior Director of Economic Security at National Employment Law Project",
    href: "https://autismsociety.org/team/andy-stettner/",
  },
  {
    name: "Kaitlin C.",
    affiliation:
      "Co-Founder, leading the Interim Board, 20+ years of experience in immigrant labor organizing, former Executive Director of the NY State Assembly Asian Pacific American Task Force",
  },
  {
    name: "Daniel Buk",
    affiliation:
      "Co-Founder, policy advisor, and labor researcher with CODE-CWA. Tech Workers Coalition and Circuit Breakers organizer. Formerly: Elizabeth Warren team, Media Matters researcher",
  },
];

const linkClassName =
  "font-medium text-primary-orange underline underline-offset-2 hover:text-primary-orange-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-orange";

function AffiliationText({
  affiliation,
  linkHref,
  linkPhrase,
}: {
  affiliation: string;
  linkHref?: string;
  linkPhrase?: string;
}) {
  if (!linkHref || !linkPhrase) return affiliation;

  const [before, after] = affiliation.split(linkPhrase);
  return (
    <>
      {before}
      <Link
        href={linkHref}
        target="_blank"
        rel="noopener noreferrer"
        className={`pointer-events-auto relative z-10 ${linkClassName}`}
      >
        {linkPhrase}
        <span className="sr-only"> (opens in a new tab)</span>
      </Link>
      {after}
    </>
  );
}

function AdvisorCard({
  name,
  affiliation,
  barClass,
  href,
  linkHref,
  linkPhrase,
}: {
  name: string;
  affiliation: string;
  barClass: string;
  href?: string;
  linkHref?: string;
  linkPhrase?: string;
}) {
  return (
    <article
      className={`group relative flex h-full min-w-0 flex-col overflow-hidden rounded-xl border bg-card shadow-sm transition-colors hover:shadow-md ${
        href
          ? "cursor-pointer border-primary-orange/25 hover:border-primary-orange/50 hover:bg-primary-orange/[0.04]"
          : "border-border"
      }`}
    >
      {href && (
        <Link
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${name} (opens in a new tab)`}
          className="absolute inset-0 z-0 rounded-xl focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-orange"
        />
      )}
      <div
        className={`h-2 shrink-0 rounded-t-xl ${barClass}`}
        aria-hidden
      />

      <div className={`flex min-h-0 min-w-0 flex-1 flex-col p-4 ${href ? "pointer-events-none" : ""}`}>
        <h3
          className={`break-words font-semibold text-foreground ${
            href ? "decoration-primary-orange/50 underline-offset-4 group-hover:underline" : ""
          }`}
        >
          {name}
        </h3>
        <p className="mt-1 break-words text-sm text-muted-foreground">
          <AffiliationText affiliation={affiliation} linkHref={linkHref} linkPhrase={linkPhrase} />
        </p>
      </div>
    </article>
  );
}

export function AboutAdvisoryBoard() {
  return (
    <section className="border-t border-border bg-white px-4 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-bebas text-3xl text-dark-blue sm:text-4xl md:text-5xl">
          Advisors
        </h2>
        <ul className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ADVISORY_BOARD.map((advisor, index) => (
            <li key={advisor.name} className="h-full">
              <AdvisorCard
                name={advisor.name}
                affiliation={advisor.affiliation}
                barClass={advisorBarClass(index)}
                href={"href" in advisor ? advisor.href : undefined}
                linkHref={"linkHref" in advisor ? advisor.linkHref : undefined}
                linkPhrase={"linkPhrase" in advisor ? advisor.linkPhrase : undefined}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
