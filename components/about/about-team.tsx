import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

type TeamMember = {
  name: string;
  role: string;
  bio: ReactNode;
  image?: string;
  imagePosition?: string;
  href?: string;
};

const WORKING_GROUPS: TeamMember[] = [
  {
    name: "Steering Committee",
    role: "Elected Worker Representatives",
    bio: (
      <>
        Shaping strategy, programs, partnerships, budgets, and the creation of new working groups.
        <br />
        <br />
        <span className="text-xs">
          Board members with fiduciary responsibility can take part, but do not make decisions for the collective.
        </span>
      </>
    ),
  },
  {
    name: "Organizing Working Group",
    role: "Layoff Crisis Support",
    href: "/programs/layoff-support",
    bio: (
      <span className="text-xs">
        Join to learn organizing skills and movement strategy, support fellow workers facing layoffs, and fight alongside other organizations for worker power and dignity.
        <br />
        <br />
        <span className="text-[0.625rem]">
          <b>Past campaigns:</b> Collective severance negotiation with 600+{" "}
          <Link
            href="https://movement.wwwrise.org/oracle"
            target="_blank"
            rel="noopener noreferrer"
            className="pointer-events-auto relative z-10 font-medium text-primary-orange underline underline-offset-2 hover:text-primary-orange-hover"
          >
            Oracle workers
          </Link>
          , and fighting AI workplace surveillance at{" "}
          <Link
            href="https://www.techpolicy.press/tech-workers-are-fighting-against-silicon-valleys-ai-push"
            target="_blank"
            rel="noopener noreferrer"
            className="pointer-events-auto relative z-10 font-medium text-primary-orange underline underline-offset-2 hover:text-primary-orange-hover"
          >
            Meta
          </Link>
          .
        </span>
      </span>
    ),
  },
  {
    name: "Community Job Support",
    role: "Job Search Councils & Daily Programming",
    href: "/programs/community-job-support",
    bio: (
      <>
        Community-building, job search support and workshops, mutual aid, remote co-working, games, movies, and fun activities.
        <br />
        <br />
        This is the heart of our community. If you&apos;re newly unemployed,{" "}
        <Link
          href="https://join.slack.com/t/whatwewill/shared_invite/zt-44xzzsr3l-GKXfKkHPYjCb3iLqZMm4vQ"
          target="_blank"
          rel="noopener noreferrer"
          className="pointer-events-auto relative z-10 font-medium text-primary-orange underline underline-offset-2 hover:text-primary-orange-hover"
        >
          join here
        </Link>
        .
      </>
    ),
  },
  {
    name: "Participatory Action Research Team",
    role: "Interviews & Publications",
    href: "/programs/participatory-action-research",
    bio: (
      <>
        <span className="text-xs">
        Join the team to practice participatory research skills, and help gather stories, data, and insights from workers to inform our organizing and advocacy.
        <br />
        <br />
          In partnership with{" "}
          <Link
            href="https://techequity.us"
            target="_blank"
            rel="noopener noreferrer"
            className="pointer-events-auto relative z-10 font-medium text-primary-orange underline underline-offset-2 hover:text-primary-orange-hover"
          >
            Tech Equity
          </Link>
          , publication forthcoming Dec. 2026.
        </span>
      </>
    ),
  },
  {
    name: "Advocacy Working Group",
    role: "Public Education & Policy Research",
    href: "/programs/policy-advocacy",
    bio: (
      <span className="text-xs">
        Join this team to better understand laws and policy proposals that impact workers. Help create public education programs, worker storytelling and media trainings, and virtual events.
        <br />
        <br />
        Be part of coalitions in CA, NY, and federally, advocating for worker rights and a stronger social safety net.
      </span>
    ),
  },
  {
    name: "Platform Engineering Team",
    role: "Worker-Owned Tech Cooperative",
    href: "/our-platform",
    bio: (
      <>
        We build the tools and platforms that power our organization.
        <br />
        <br />
        <span className="text-xs">
          Join to help us build a membership platform and organizing tools that are secure, accessible, and open source. Part of a long-term goal to build a cooperative that can provide paid work to unemployed workers.
        </span>
      </>
    ),
  },
  {
    name: "Media & Digital Organizing",
    role: "Newsletter & Social Media",
    href: "/news",
    bio: (
      <>
        Inspire the Gen-Z, Millennial, and Gen-X workers facing layoffs and prolonged unemployment.
        <br />
        <br />
        <span className="text-xs">
          Join to help build creative campaigns, and empower a broader movement.
        </span>
      </>
    ),
  },
  {
    name: "Governance, Safety Committees",
    role: "How we work together",
    bio: (
      <>
        Staying in alignment with our values and principles.
        <br />
        <br />
        <span className="text-xs">
          Join to help us maintain a cooperative culture of care that ensures safety, accountability, and transparency.
        </span>
      </>
    ),
  },
];

const CORE_TEAM: TeamMember[] = [
  {
    name: "AM",
    role: "Lead Organizer - Advocacy & Policy Research",
    bio: "",
  },
  {
    name: "AT",
    role: "Policy, Fundraising, International Worker Solidarity Organizing",
    bio: "",
  },
  {
    name: "BB",
    role: "Community Job Support / Engineering & Policy",
    bio: "",
  },
  {
    name: "CV",
    role: "Fundraising & Grants",
    bio: "",
  },
  {
    name: "DH",
    role: "Lead Organizer & Participatory Action Researcher",
    bio: "",
  },
  {
    name: "DM",
    role: "Engineer / Community Job Support",
    bio: "",
  },
  {
    name: "EO",
    role: "Lead Community Builder - Engineer / Job Search Council",
    bio: "",
  },
  {
    name: "HJ",
    role: "Lead Organizer - Media & Digital Organizing Team",
    bio: "",
  },
  {
    name: "KA",
    role: "Co-founder, Designer / Media for Social Movements",
    bio: "",
  },
  {
    name: "KC",
    role: "Co-founder, Interim Board, Advisor: Organizing & Policy",
    bio: "",
  },
  {
    name: "MG",
    role: "Researcher / Job Search Council facilitator",
    bio: "",
  },
  {
    name: "MM",
    role: "Lead Organizer / Technologist - Organizing & Layoff Support",
    bio: "",
  },
  {
    name: "SJ",
    role: "Lead Organizer - Participatory Action Research",
    bio: "",
  },
  {
    name: "SS",
    role: "Lead Organizer - Community Job Support",
    bio: "",
  },
  {
    name: "TH",
    role: "Product Lead for Engineering Platform, Layoff Support & Policy, Advisor: Oracle worker organizer",
    bio: "",
  },
  {
    name: "TR",
    role: "Lead Organizer - Platform Engineering Team",
    bio: "",
  }
];

function TeamCard({
  name,
  role,
  bio,
  image,
  imagePosition,
  href,
}: {
  name: string;
  role: string;
  bio: ReactNode;
  image?: string;
  imagePosition?: string;
  href?: string;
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
          aria-label={name}
          className="absolute inset-0 z-0 rounded-xl focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-orange"
        />
      )}
      {image && (
        <div className="relative w-full shrink-0 overflow-hidden" style={{ height: "160px" }}>
          <Image
            src={image}
            alt={name}
            fill
            className="object-cover"
            style={{ objectPosition: imagePosition ?? "top" }}
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          />
        </div>
      )}
      <div className={`flex min-h-0 min-w-0 flex-1 flex-col p-4 ${href ? "pointer-events-none" : ""}`}>
        <h3
          className={`break-words font-semibold text-foreground ${
            href ? "decoration-primary-orange/50 underline-offset-4 group-hover:underline" : ""
          }`}
        >
          {name}
        </h3>
        <p className="mt-1 break-words text-sm font-medium text-primary-orange">{role}</p>
        {bio && (
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {bio}
          </p>
        )}
      </div>
    </article>
  );
}

function TeamGrid({ members, showBio = true }: { members: TeamMember[]; showBio?: boolean }) {
  return (
    <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {members.map((member) => (
        <li key={member.name} className="h-full">
          <TeamCard
            name={member.name}
            role={member.role}
            bio={showBio ? member.bio : ""}
            image={member.image}
            imagePosition={member.imagePosition}
            href={member.href}
          />
        </li>
      ))}
    </ul>
  );
}

export function AboutTeam() {
  return (
    <section className="border-t bg-white px-4 py-16 md:py-24">
      <div className="mx-auto max-w-6xl space-y-16">
        <div id="workers-collective" className="scroll-mt-24">
          <h2 className="font-bebas text-3xl text-dark-blue sm:text-4xl md:text-5xl">
            Workers Collective
          </h2>
          <p className="mx-auto mt-8 max-w-4xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            As a democratic and worker-led organization, we share in distributed decision-making across <b>Working Groups</b> and the <b>Steering Committee</b>, which is elected by the <b>Assembly</b> of all members.
          </p>
          <p className="mx-auto mt-8 max-w-4xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            All members have a vote in our weekly{" "}
            <Link
              href="https://tinyurl.com/calendarwww"
              target="_blank"
              rel="noopener noreferrer"
              className="pointer-events-auto relative z-10 font-medium text-primary-orange underline underline-offset-2 hover:text-primary-orange-hover"
            >
              All Hands
            </Link>{" "}
            meeting. We encourage you to join and take ownership in our{" "}
            <Link
              href="https://www.theselc.org/worker_selfdirected_nonprofits"
              target="_blank"
              rel="noopener noreferrer"
              className="pointer-events-auto relative z-10 font-medium text-primary-orange underline underline-offset-2 hover:text-primary-orange-hover"
            >
              cooperative organization
            </Link>
            . In the model of sociocracy, we value worker solidarity, mutual aid, and organize to empower leadership by directly impacted workers across diverse experiences and fields.
          </p>
          <br/>
          <TeamGrid members={WORKING_GROUPS} />
        </div>

        <div>
          <h2 className="font-bebas text-3xl text-dark-blue sm:text-4xl md:text-5xl">
            Leadership Team
          </h2>
          <p className="mt-4 max-w-4xl text-xs leading-relaxed text-muted-foreground">
            Names are displayed as initials to protect the privacy of certain members of our all-volunteer team. We are urgently seeking funding to hire full-time staff organizers to help expand our programming and organizing capacity.
          </p>
          <TeamGrid members={CORE_TEAM} showBio={false} />
        </div>
      </div>
    </section>
  );
}
