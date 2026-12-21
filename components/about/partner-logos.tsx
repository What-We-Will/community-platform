import Image from "next/image";
import Link from "next/link";

const PARTNER_LOGOS = [
  {
    name: "Tech Workers Coalition",
    href: "https://techworkerscoalition.org",
    src: "tech-workers-coalition.svg",
    width: 400,
    height: 400,
    className: "h-16",
  },
  {
    name: "Tech Equity",
    href: "https://techequity.us",
    src: "tech-equity.svg",
    width: 151,
    height: 56,
    className: "h-12",
  },
  {
    name: "Fund for Guaranteed Income",
    href: "https://f4gi.org",
    src: "fund-for-guaranteed-income.svg",
    width: 261,
    height: 74,
    className: "h-12",
  },
  {
    name: "National Employment Law Project",
    href: "https://www.nelp.org",
    src: "nelp-logo.svg",
    width: 252,
    height: 61,
    className: "h-12",
  },
  {
    name: "LaborTech Research Network",
    href: "https://labortechresearchnetwork.org",
    src: "labortech-research-network.webp",
    width: 512,
    height: 512,
    className: "h-20",
  },
  {
    name: "Evitable",
    href: "https://evitable.com",
    src: "evitable.png",
    width: 190,
    height: 222,
    className: "h-14",
  },
  {
    name: "Public Integrity Project",
    href: "https://publicintegrityproject.org",
    src: "public-integrity-project.png",
    width: 750,
    height: 247,
    className: "h-14",
  },
  {
    name: "Jobs with Justice",
    href: "https://jwj.org",
    src: "jobs-with-justice.svg",
    width: 371,
    height: 49,
    className: "h-8",
  },
  {
    name: "Equity Tech Collective",
    href: "https://equitytechcollective.org",
    src: "equity-tech-collective.png",
    width: 158,
    height: 64,
    className: "h-12",
  },
] as const;

export function PartnerLogos() {
  return (
    <ul className="mt-12 flex flex-wrap items-center justify-center gap-x-10 gap-y-8 border-t border-border pt-10">
      {PARTNER_LOGOS.map(({ name, href, src, width, height, className }) => (
        <li key={name}>
          <Link
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${name} (opens in a new tab)`}
            className="inline-flex rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-orange"
          >
            <Image
              src={`/images/partners/${src}`}
              alt=""
              width={width}
              height={height}
              className={`${className} w-auto`}
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}
