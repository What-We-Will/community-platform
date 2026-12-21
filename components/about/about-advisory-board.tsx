import type { ReactNode } from "react";
import Link from "next/link";

import { ResistFundNote } from "@/components/about/resist-fund-note";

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
    name: "Terry Hale",
    affiliation:
      "Co-Founder SuiteEscape. Helping thousands of his colleagues at Oracle after mass layoffs.",
  },
  {
    name: "Tim Newman",
    affiliation:
      "Senior Vice President of Labor Programs at Tech Equity. Former Director of Worker Impact at Coworker.org.",
    href: "https://techequity.us/people/tim-newman/",
  },
  {
    name: "Jerome Greco",
    affiliation: "Public Defender, Legal Aid Society, Digital Forensics Unit, Anti-Surveillance & Tech/AI Policy",
    href: "https://www.law.columbia.edu/faculty/jerome-greco",
  },
  {
    name: "Dr. Misha Hadar",
    affiliation: "Professor, Communications Workers of America (UCAW Board)",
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
        <p className="mt-10 text-sm leading-relaxed text-muted-foreground">
          <strong>Solidarity and gratitude to our movement allies</strong> who have provided us training and support in our first year at{" "}
          <strong>Meta Workers for Change</strong>
          ,{" "}
          <AllyLink href="https://www.amazonclimatejustice.org">Amazon Employees for Climate Justice (AECJ)</AllyLink>
          ,{" "}
          <AllyLink href="https://www.alphabetworkersunion.org">Alphabet Workers Union</AllyLink>
          ,{" "}
          <AllyLink href="https://linktr.ee/wowgg_cwa">Blizzard Game Workers Union</AllyLink>
          ,{" "}
          <AllyLink href="https://code-cwa.org">CODE-CWA</AllyLink>
          ,{" "}
          <AllyLink href="https://nytimesguild.org/tech/">New York Times Tech Guild</AllyLink>
          ,{" "}
          <AllyLink href="https://posttechguild.org">Washington Post Tech Guild</AllyLink>
          ,{" "}
          <AllyLink href="https://collectiveaction.tech">Collective Action in Tech</AllyLink>
          ,{" "}
          <AllyLink href="https://www.workersdecide.tech" parenContent={<>(<strong>Gershom Bazerman</strong>)</>}>WorkersDecide.tech</AllyLink>
          ,{" "}
          <AllyLink href="https://workerorganizing.org">Emergency Workers Organizing Committee (EWOC)</AllyLink>
          ,{" "}
          <AllyLink href="https://organizing4power.org">Organizing 4 Power</AllyLink>
          ,{" "}
          <AllyLink href="http://momentumcommunity.org" parenContent={<>(Saij & <strong>Wilder</strong>)</>}>Momentum</AllyLink>
          ,{" "}
          <AllyLink href="https://architecturesofchange.xyz" parenContent={<>(<strong>Simone Robutti</strong> & Miho Soon)</>}>Architectures for Change</AllyLink>
          ,{" "}
          <AllyLink href="https://www.techworkercommunityafrica.com">Techworker Community Africa</AllyLink>
          ,{" "}
          <AllyLink href="https://utaw.tech">UTAWK</AllyLink>
          ,{" "}
          <AllyLink href="https://athenaforall.org" parenContent={<>(<strong>Andrea Dehlendorf & William Fitzgerald</strong>)</>}>Athena Coalition</AllyLink>
          ,{" "}
          <AllyLink href="https://united4respect.org" parenContent={<>(<strong>Bianca Agustin</strong>)</>}>United for Respect</AllyLink>
          ,{" "}
          <AllyLink href="https://iceout.org" parenContent={<>(<strong>AnnE</strong>)</>}>ICEout</AllyLink>
          ,{" "}
          Tech & Roses (<strong>Crystal</strong> & Wilder)
          ,{" "}
          <AllyLink href="https://calaborfed.org">California Labor Federation</AllyLink>
          ,{" "}
          <AllyLink href="https://publicintegrityproject.org" parenContent={<>(<strong>Brendan Ballou</strong>)</>}>Public Integrity Project</AllyLink>
          ,{" "}
          <AllyLink href="https://sugarlaw.org" parenContent={<>(<strong>Jacob Fallman</strong>, Tony Paris)</>}>Sugar Law Center for Economic and Social Justice</AllyLink>
          ,{" "}
          <AllyLink href="https://bds.org" parenContent={<>(<strong>Nicole Salk</strong>)</>}>Brooklyn Legal Defenders</AllyLink>
          ,{" "}
          <AllyLink href="https://legalaidnyc.org" parenContent={<>(<strong>Jerome Greco</strong>)</>}>Legal Aid Society of New York</AllyLink>
          ,{" "}
          <AllyLink href="https://raisnerroupinian.com">Raisner Roupinian (Jack Raisner)</AllyLink>
          ,{" "}
          <AllyLink href="https://altshulerberzon.com">Altshuler Berzon (Connie Chan)</AllyLink>
          ,{" "}
          <AllyLink href="https://www.llrlaw.com">Lichten & Liss-Riordan (Shannon Liss-Riordan)</AllyLink>
          ,{" "}
          <AllyLink href="https://formation.dev" parenContent={<>(<strong>Michael & Sophie Novati</strong>)</>}>Formation</AllyLink>
          ,{" "}
          <AllyLink href="https://home.coworker.org">Coworker.org</AllyLink>
          ,{" "}
          <AllyLink href="https://evitable.com">Evitable</AllyLink>
          ,{" "}
          <AllyLink href="https://irreplaceable.org">Irreplaceable</AllyLink>
          ,{" "}
          <AllyLink href="https://windfalltrust.org">Windfall Trust (Deric Cheng)</AllyLink>
          ,{" "}
          <AllyLink href="https://futureoflife.org" parenContent={<>(<strong>Wes McEnany</strong>)</>}>Future of Life Institute</AllyLink>
          ,{" "}
          <AllyLink href="https://metagov.org">Metagov</AllyLink> & <AllyLink href="https://www.aspeninstitute.org" parenContent={<>(<strong>B Cavello</strong>)</>}>Aspen Institute</AllyLink>
          ,{" "}
          <AllyLink href="https://uitcc.org">UITCC (Marcus Courtney)</AllyLink>
          ,{" "}
          <AllyLink href="https://jwj.org" parenContent={<>(<strong>Michaela Winter</strong>)</>}>Jobs with Justice</AllyLink>
          ,{" "}
          and{" "}
          <AllyLink href="https://www.nelp.org/explore-the-issues/unemployment-insurance/" parenContent={<>(<strong>Alexa Tapia</strong>)</>}>NELP UI Movement</AllyLink>
          .
        </p>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          Special thanks to <strong>Brendan Ballou</strong>, founder of the{" "}
          <AllyLink href="https://publicintegrityproject.org">Public Integrity Project</AllyLink> and former Special Counsel, U.S. Department of Justice, Antitrust Division, who won the fight for workers against Twitter and Elon Musk. We&apos;re grateful for all of your ongoing support and help to workers in our membership.
        </p>
        <ResistFundNote />
      </div>
    </section>
  );
}

function AllyLink({ href, children, parenContent }: { href: string; children: string; parenContent?: ReactNode }) {
  const parenIndex = parenContent !== undefined ? -1 : children.indexOf("(");
  const linked = parenIndex >= 0 ? children.slice(0, parenIndex).trimEnd() : children;
  const paren = parenIndex >= 0 ? children.slice(parenIndex) : null;
  return (
    <>
      <Link href={href} target="_blank" rel="noopener noreferrer" className={linkClassName}>
        {linked}
        <span className="sr-only"> (opens in a new tab)</span>
      </Link>
      {parenContent && <span className="text-muted-foreground"> {parenContent}</span>}
      {!parenContent && paren && <span className="text-muted-foreground"> {paren}</span>}
    </>
  );
}
