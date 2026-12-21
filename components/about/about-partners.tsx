import Link from "next/link";

import { PartnerLogos } from "@/components/about/partner-logos";

const linkClassName =
  "font-medium text-primary-orange underline underline-offset-2 hover:text-primary-orange-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-orange";

function PartnerLink({ href, children }: { href: string; children: string }) {
  return (
    <Link href={href} target="_blank" rel="noopener noreferrer" className={linkClassName}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </Link>
  );
}

export function AboutPartners() {
  return (
    <section className="border-t border-border bg-white px-4 py-16 md:py-24">
      <div className="mx-auto max-w-4xl">
        <h2 className="font-bebas text-3xl text-dark-blue sm:text-4xl md:text-5xl">
          Partners
        </h2>
        <div className="mt-8 space-y-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
          <p>
            What We Will is a worker center incubated by the{" "}
            <PartnerLink href="https://techworkerscoalition.org">Tech Workers Coalition</PartnerLink>
            . We are an incorporated 501(c)3, fiscally sponsored by{" "}
            <PartnerLink href="https://equitytechcollective.org">Equity Tech Collective</PartnerLink>
            .
          </p>
          <p>
            Thank you to our partners and advisors at{" "}
            <PartnerLink href="https://techequity.us">Tech Equity</PartnerLink>
            ,{" "}
            <PartnerLink href="https://aicommonsproject.org">AI Commons Project</PartnerLink>
            ,{" "}
            <PartnerLink href="https://www.nelp.org">National Employment Law Project</PartnerLink>
            ,{" "}
            <PartnerLink href="https://publicintegrityproject.org">Public Integrity Project</PartnerLink>
            ,{" "}
            <PartnerLink href="https://labortechresearchnetwork.org">LaborTech Research Network</PartnerLink>
            ,{" "}
            <PartnerLink href="https://momentumcommunity.org">Momentum</PartnerLink>
            ,{" "}
            <PartnerLink href="https://evitable.com">Evitable</PartnerLink>
            ,{" "}
            <PartnerLink href="https://athenaforall.org">Athena Coalition</PartnerLink>
            , and{" "}
            <PartnerLink href="https://jwj.org">Jobs with Justice</PartnerLink>
            .
          </p>
          <p>
            We are currently entirely volunteer-run and grassroots, seeking support to hire full-time organizers. We&apos;ve accomplished a lot together in one year with only individual donations, and zero sustaining grant funding. Imagine what we can build together if we had more resources.
          </p>
          <p>
            <strong className="font-semibold text-foreground">
              Be part of the mass movement <u>we will</u> build with your support.
            </strong>
          </p>
        </div>
        <PartnerLogos />
      </div>
    </section>
  );
}
