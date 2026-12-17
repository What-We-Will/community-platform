import Link from "next/link";
import { ActionNetworkFormEmbed } from "./action-network-form-embed";
import { LandingFooter } from "./landing-footer";

const DONATE_URL =
  "https://secure.givelively.org/donate/equity-tech-collective/what-we-will";

export function LandingCtaBlock() {
  return (
    <section
      id="newsletter"
      className="scroll-mt-20 bg-dark-blue text-white"
    >
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="h-16 md:h-20" aria-hidden="true" />
        <div className="grid gap-12 md:grid-cols-2 md:gap-16 lg:gap-20">
          <div>
            <h2 className="font-bebas text-4xl uppercase tracking-wide md:text-5xl">
              Support Our Work
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/90 md:text-base">
              <strong className="block">
                We are a 100% volunteer-run organization that is very lean,
                effective, and resource-strapped, and we are punching way above
                our weight!
              </strong>
              <span className="mt-2 block">
                Your donation goes a long way to help us organize workers, build
                mutual aid, and fight for a more inclusive and equitable future of
                work.
              </span>
            </p>
            <div className="mt-8">
              <Link
                href={DONATE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-lg bg-white px-8 py-3 text-base font-semibold text-dark-blue shadow-md transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-warm-beige hover:shadow-lg active:translate-y-0 active:shadow-md"
              >
                Help Us Grow
              </Link>
            </div>
          </div>

          <div>
            <h2 className="font-bebas text-4xl uppercase tracking-wide md:text-5xl">
              Join Our Community
            </h2>
            <div className="mt-8">
              <ActionNetworkFormEmbed variant="dark" />
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <a
                href="https://join.slack.com/t/whatwewill/shared_invite/zt-44xzzsr3l-GKXfKkHPYjCb3iLqZMm4vQ"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-lg bg-primary-orange px-3 py-3 text-center text-sm font-semibold text-white shadow-md transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-primary-orange-hover hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:translate-y-0 active:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                2. Join Our Slack Community
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a
                href="https://us02web.zoom.us/meeting/register/jII1PeSRTsWRNonINt9LXQ"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-lg bg-accent-green px-3 py-3 text-center text-sm font-semibold text-white shadow-md transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-accent-green/90 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:translate-y-0 active:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                3. Attend an Orientation
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>
        </div>
        <LandingFooter
          variant="dark"
          className="mt-12 border-t border-white/15 pt-8 md:mt-16"
        />
        <div className="h-6 md:h-8" aria-hidden="true" />
      </div>
    </section>
  );
}
