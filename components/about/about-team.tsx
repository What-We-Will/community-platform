import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { ImpactReportCta } from "@/components/about/impact-report-cta";
import {
  LeadershipBioCard,
  type LeadershipProfile,
} from "@/components/about/leadership-bio-card";
import {
  LeadershipPhotoStrip,
  photoStripMembers,
} from "@/components/about/leadership-photo-strip";

// Leadership photo strip order. Brandon stays last, after this list.
const PHOTO_STRIP_ORDER = ["AT", "HJ", "KC", "SS", "TH", "EOR", "MM", "BB"];

type TeamMember = {
  name: string;
  role: string;
  bio: ReactNode;
  image?: string;
  imagePosition?: string;
  href?: string;
  profile?: LeadershipProfile;
};

const WORKING_GROUPS: TeamMember[] = [
  {
    name: "Steering Committee",
    role: "Elected Worker Representatives",
    bio: (
      <>
        Shaping strategy, programs, partnerships, budgets, and the creation of
        new working groups.
        <br />
        <br />
        <span className="text-xs">
          Board members with fiduciary responsibility can take part, but do not
          make decisions for the collective.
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
        Join to learn organizing skills and movement strategy, support fellow
        workers facing layoffs, and fight alongside other organizations for
        worker power and dignity.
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
        Community-building, job search support and workshops, mutual aid, remote
        co-working, games, movies, and fun activities.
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
          Join the team to practice participatory research skills, and help
          gather stories, data, and insights from workers to inform our
          organizing and advocacy.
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
        Join this team to better understand laws and policy proposals that
        impact workers. Help create public education programs, worker
        storytelling and media trainings, and virtual events.
        <br />
        <br />
        Be part of coalitions in CA, NY, and federally, advocating for worker
        rights and a stronger social safety net.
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
          Join to help us build a membership platform and organizing tools that
          are secure, accessible, and open source. Part of a long-term goal to
          build a cooperative that can provide paid work to unemployed workers.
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
        Inspire the Gen-Z, Millennial, and Gen-X workers facing layoffs and
        prolonged unemployment.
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
          Join to help us maintain a cooperative culture of care that ensures
          safety, accountability, and transparency.
        </span>
      </>
    ),
  },
];

const CORE_TEAM: TeamMember[] = [
  {
    name: "AM",
    role: "Lead Organizer - Policy & Advocacy, Governance, Safety",
    bio: "",
    profile: {
      name: "Andy M.",
      paragraphs: [
        "Andy M. is a seasoned product designer with 25 years of experience in nearly every corner of the industry. He started in editorial and media, then did agency consulting on education and large retail systems projects, built products at startups, and now works in big tech. He has watched technology change many times along the way, but none of those changes compares to the shift AI is bringing now.",
        "Andy has spent his career using design to solve human problems, from accessibility to cognitive load to the outcomes people actually need. He leads with empathy, and he believes in worker equity: the people who build technology, and the people it affects, deserve a real vision of what it creates. That belief drives his work as a lead on the Policy and Advocacy team at What We Will. He has worked on lobby days in Sacramento for California's No Robo Bosses Act, a bill that would limit how employers use AI and automated systems to make decisions about workers.",
        "For most of his career, Andy has lived two lives: one as a tech worker, the other supporting movement work. That work taught him that how a system is designed decides who it serves. Now that AI is reshaping the industry and threatening to concentrate wealth and power in fewer hands, the two lives have come together. Today, he brings a designer's instinct and the lessons of movement work to the same question: how do we shape AI so it serves people instead of hurting them?",
      ],
    },
  },
  {
    name: "AS",
    role: "Layoff Crisis Support / Product & Strategy",
    bio: "",
  },
  {
    name: "AT",
    role: "Fundraising Lead, International Worker Solidarity Organizing",
    bio: "",
    profile: {
      name: "Aarushi",
      image: "/images/team/aarushi.jpg",
      imagePosition: "object-[center_22%]",
      paragraphs: [
        "Aarushi is a fundraising and international solidarity lead at What We Will, working on projects to consolidate findings from past tech worker movements to build better strategies, to build sustainable fundraising strategies, to improve internal governance and to develop ways to strengthen international worker solidarity. She also supports policy research, advocacy and technology. A data scientist, policy analyst and AI expert by training, Aarushi brings six years of experience in research, engineering and programming across nonprofit, private, public and multilateral sectors in more than 10 countries. As senior engineer and product manager, she led the development of machine learning algorithms, enterprise data products and social programme chatbots to improve productivity and ease access to clean data. Most recently, she worked as a consultant with UNICEF to build social protection programmes and policies to support families and children in Kazakhstan, South Africa, Trinidad and Tobago, Bangladesh and Nigeria. As an organiser and program manager, she is currently working with several grassroots groups to promote community building and policy advocacy. This extensive network of relationships includes civic tech, labour, urban transit, housing, climate justice and basic income groups across the world.",
        "Aarushi is interested in creating strong AI governance frameworks and exploring the impacts of emerging technologies and climate change on informal labour, gig workers, social protection and migration, as well as developing civic tech tools with responsible AI. In her free time, she loves catching up with the Premier and Champions' League games, playing football with friends, exploring diverse cuisines, riding public transit and hiking.",
      ],
    },
  },
  {
    name: "BB",
    role: "Community Job Support: Daily Standup, Engineering & Policy",
    bio: "",
    profile: {
      name: "Brandon",
      image: "/images/team/kid.jpg",
      paragraphs: [
        'Brandon aka "Kid" studied computer science at the University of Idaho and made a career as a contractor in the aerospace industry, performing Verification & Validation of safety critical software systems for aircraft and spacecraft. He is passionate about quality, safety, and consumer and labor rights, with a special focus on aligning work with the human design.',
        "Kid hosts the morning daily stand-up and applies his organization skills to keep What We Will organized and on track. He shares critical thoughts and wisdom with the Policy and Advocacy working group, and wrote an op-ed regarding unemployment benefits policy. Kid is also no stranger to the Basic Income community, having hosted a Basic Income Rally in 2021. When between contracts, with no time constraints, Kid travels the world for extended periods. He has been known to do stand-up comedy from time to time and once performed an impromptu comedy show in Victoria Falls, Zimbabwe.",
      ],
    },
  },
  {
    name: "CVL",
    role: "Former Co-Director, Fundraising & Grants, Fiscal Sponsor",
    bio: "",
  },
  {
    name: "DG",
    role: "Community-building & Games, Platform Engineer",
    bio: "",
  },
  {
    name: "DH",
    role: "Lead Organizer & Participatory Action Researcher, Governance",
    bio: "",
    profile: {
      name: "Dieu",
      pronouns: "they/he",
      paragraphs: [
        "Dieu H. (they/he) contributes across the board at What We Will. Dieu builds and maintains our software platform, co-authored our report on workers' experiences with AI, and led the design of our member-led governance structure. They believe deeply in the power of everyday people organizing for change, and work to align our team on strategy and build capacity while staying true to our mission.",
        "Dieu has worked as a software engineer in Big Tech and at startups, and wants to use technology to bring people together instead of driving them apart, and to build power for workers and marginalized communities instead of fueling surveillance and exploitation. Before tech, Dieu organized family child care providers with Service Employees International Union (SEIU) and built and led the grassroots collective VietUnity, where members ran a youth leadership program, provided language services and accompaniment to court hearings and ICE check-ins, and halted the deportation orders of Vietnamese immigrants. VietUnity also helped win the return of a Vietnamese American mother who had already been deported to Vietnam, and won County of Santa Clara funding for immigrant legal defense. Dieu has also taught at East Side Union High School District, served as community liaison for the San Jose Vice Mayor, and contributed leadership to multiple local electoral campaigns.",
        "Dieu grew up in East Side San Jose in a working-class immigrant family and studied Political Science, Labor & Workplace Studies, and Asian American Studies at UCLA. Dieu wears many hats, but is often seen in a duckie beanie. Off the clock, you'll find Dieu cheering on the Warriors and the Valkyries, and coaching youth basketball.",
      ],
    },
  },
  {
    name: "DM",
    role: "Engineering Team, Community Job Support: Leetcode practice",
    bio: "",
  },
  {
    name: "EOR",
    role: "Lead Community Builder - Engineer / Job Search Council",
    bio: "",
    profile: {
      name: "Erin",
      image: "/images/team/erin.jpg",
      paragraphs: [
        "Erin has experience in many different things, of which community management is not one. Upon arriving at WWW, she posted so many annoying Slack messages that she was inadvertently christened with the role. Self-deprecating humor is an important part of her day-to-day life.",
        "Erin has long been drawn to understanding the impact of economic and public policy on people, particularly immigrants. She moved to Peru to learn Spanish with the goal of advocating for migrant farmworkers, which she went on to do as a paralegal for several years, coordinating outreach across six southern states.",
        "Most recently, she was a data engineer in the healthcare space but would love to return to nonprofit work. She loves thinking through how systems work, finding ways to improve efficiency, and organizing information. In her personal life, she enjoys photography, knitting, reading, and going down increasingly obscure rabbit holes. Don't break it to her that her beloved cat and dog aren't, in fact, children.",
      ],
    },
  },
  {
    name: "HJ",
    role: "Lead Organizer of Media Team & Co-Lead Layoff Crisis Support",
    bio: "",
    profile: {
      name: "Hope",
      image: "/images/team/hope.jpeg",
      paragraphs: [
        "Hope comes from the world of MarTech working as a digital marketer and is reborn as an organizer in the fight against big tech and ongoing layoffs due to investing in data centers.",
        "In What We Will, Hope is the lead of the media & digital organizing working group and co-lead of the layoff crisis support and organizing working group. She's leading the strategy to build out a new member acquisition program, involving welcome journey campaigns, CRM, and developing Standard Operating Procedures for ongoing communications.",
        "Outside of What We Will, she works with local fashion designers in Philadelphia promoting their collections and telling the story of fashion and manufacturing through an exhibit called the Eras of Fashion.",
      ],
    },
  },
  {
    name: "JT",
    role: "Curriculum Development & Product (cofounder)",
    bio: "",
  },
  {
    name: "KA",
    role: "Designer / Media for Social Movements (cofounder)",
    bio: "",
  },
  {
    name: "KC",
    role: "Former Co-Director, Interim Board Advisor (cofounder)",
    bio: "",
    profile: {
      name: "Kaitlin",
      image: "/images/team/kaitlin-cort.jpeg",
      paragraphs: [
        'Kaitlin is a co-founder of What We Will, helping to bring together an amazing team with diverse skills across organizing, research, policy, and engineering. She helps develop strategy and vision, and builds external partnerships, while seeking funding and resources for the organization to continue to grow in capacity. She led organizing campaigns at What We Will with Oracle and Meta, and co-developed the "basic income experiment", a cash disbursement program with the Fund for Guaranteed Income. She has also worked on engineering for the platform, and building curriculum that ties together technical skills in the age of AI, with worker organizing training and political activation.',
        "Kaitlin has 10 years of experience as a software engineer/data scientist and 20+ years experience in immigrant labor organizing and policy work. She led the Basebuilding working group at Tech Workers Coalition, and cofounded Civic Spark, a civic tech worker cooperative in Tulsa, Oklahoma. Prior to tech, she co-founded Red Canary Song, the first solidarity union for immigrant massage workers and sex workers in the U.S., which helped pass two laws in the New York State legislature. Kaitlin trained in informal sector worker center organizing at the Street Vendor Project, and worked on migrant labor rights and policy research for the National Domestic Workers Alliance. She also led the policy media and communication team at NSWP, an international human rights organization, bringing together 100+ sex worker organizations across the world, speaking at the United Nations to win the endorsement of the UNDP, Human Rights Watch, and Amnesty International for the decriminalization and labor rights of sex workers.",
        "Kaitlin served as the Executive Director of the Asian Pacific American Task Force in the New York State Assembly, and led various Asian American community organizations, since co-founding Chinatown Literacy Project in 2004 with Chinatown Youth Initiatives. She has a Master's in Data Science for Public Policy at NYU, and studied Mathematics and Economics at Columbia University, and graduate-level Computer Science with a focus on machine learning infrastructure, cloud cybersecurity, and A.I. research at UPenn and MIT. In her free time, she enjoys reading and reviewing books on GoodReads, planting pollinator-friendly wildflowers, and devoutly seeking out people to have tacos with her on Tuesdays.",
      ],
    },
  },
  {
    name: "KD",
    role: "Grantwriter & Policy/Advocacy",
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
    profile: {
      name: "Mrsa",
      image: "/images/team/mrsa.jpg",
      paragraphs: [
        "Mrsa is a long time tech worker and newly minted organizer in the fight against hyperscale data centers and tech worker labor organizing. She's worked in both big tech and small startups, helps educate organizations on what responsible AI usage and governance looks like, and researches small model, local AI use cases in an effort to help make decentralized AI more accessible.",
        "In What We Will, Mrsa is the lead of the layoff crisis support and organizing working group. She led two support circles for Microsoft workers considering a VEO to help them understand their options and connect with other affected workers. She also assists with internal process debugging and facilitation on topics like adopting an internal AI policy. Outside of What We Will, she's working with global activists and folks in Tech Workers Coalition in a global solidarity campaign against big tech and data centers.",
      ],
    },
  },
  {
    name: "SJ",
    role: "Lead Organizer - Participatory Action Research",
    bio: "",
    profile: {
      name: "Sonia J.",
      paragraphs: [
        "Sonia has been a UX Researcher and mentor for about 10 years. Prior to her experience as a researcher, she was an employment lawyer. While she has worked in a number of different tech companies, her unique background gives her the expertise to work in heavily regulated industries such as healthcare and finance.",
        "She has now taken her qualitative interviewing skills into supporting policy changes from the ground up. She has started community organizing in San Francisco on efforts such as employment and layoff guidance and creating safer intersections in the city.",
        "In What We Will, Sonia has led the Participatory Action Research working group in creating a green paper on the state of tech workers today. This paper outlines the realities of working in companies with mass layoffs and AI mandates and provides direction on policy changes based on worker experiences.",
        "Sonia is passionate about teaching people about their employment rights and creating strong community support networks. In her free time, she enjoys outdoor rock climbing, water color painting and spoiling her cat.",
      ],
    },
  },
  {
    name: "SS",
    role: "Lead Organizer - Community Job Support, Program Manager",
    bio: "",
    profile: {
      name: "Sabrina S, PMP | Program Management & Workforce Development",
      image: "/images/team/sabrina-shuss.jpg",
      pronouns: "they/them",
      paragraphs: [
        "Sabrina S. is a certified Project Management Professional (PMP) whose background spans operations, risk management, process improvement, and cross-functional leadership. They hold a degree in Business Administration with a minor in Psychology from the University of California, Irvine, and currently works in graduate medical education at Oklahoma State University.",
        "As an early member of What We Will's core team, Sabrina played an instrumental role in translating the organization's vision into actionable programs and operational frameworks. They directed program management across six teams during WWW's formative stages, establishing processes to support collaboration, organizational alignment, and sustainable growth.",
        "Within Workforce Development, Sabrina led the Job Search Support Group, facilitating daily standups, collaborative coworking sessions, and Job Search Councils to provide structure, accountability, and community for individuals navigating career transitions. They also led organizational orientations and authored the original 60-page Layoff Resource Guide, a comprehensive resource designed to help displaced workers navigate the complexities of unemployment and career reentry.",
        "Their professional interests lie at the intersection of organizational psychology, systems thinking, and operational excellence, with a particular emphasis on building sustainable, human-centered organizations. They are drawn to the challenge of translating ambitious ideas into practical, enduring solutions that improve how people work and access opportunities.",
        "Outside of their professional pursuits, Sabrina enjoys theater, culinary experimentation, and exploring new creative disciplines.",
      ],
    },
  },
  {
    name: "TH",
    role: "Product Lead for Engineering Platform, Layoff Support & Policy",
    bio: "",
    profile: {
      name: "Terry Hale",
      image: "/images/team/terry-hale.jpg",
      paragraphs: [
        "Terry Hale leads the product working group for What We Will's platform. He was a senior product manager at Oracle NetSuite for six and a half years until his role was eliminated in an August 2025 layoff. Before that he worked in software development, advertising, marketing, sales and retail.",
        "After the layoff, Terry started speaking publicly about Oracle and other companies pointing to AI to explain job cuts. He also wanted laid-off workers to have somewhere to go for help. His posts ended up bringing many of them into SuiteEscape, a private community that has helped grow to over 4,000 former Oracle employees. That community is what put him in contact with and led him to join, What We Will, to help reach others in tech who may find themselves in similar circumstances.",
        "In his spare time, Terry likes building things, whether that's a project car, software or making music. He grew up in a small railroad town in northwest Oklahoma and now lives in Oklahoma City with his wife, daughter, three cats and dog.",
      ],
    },
  },
  {
    name: "TR",
    role: "Lead Organizer - Platform Engineering Team",
    bio: "",
  },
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
        <div
          className="relative w-full shrink-0 overflow-hidden"
          style={{ height: "160px" }}
        >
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
      <div
        className={`flex min-h-0 min-w-0 flex-1 flex-col p-4 ${href ? "pointer-events-none" : ""}`}
      >
        <h3
          className={`break-words font-semibold text-foreground ${
            href
              ? "decoration-primary-orange/50 underline-offset-4 group-hover:underline"
              : ""
          }`}
        >
          {name}
        </h3>
        <p className="mt-1 break-words text-sm font-medium text-primary-orange">
          {role}
        </p>
        {bio && (
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {bio}
          </p>
        )}
      </div>
    </article>
  );
}

function TeamGrid({
  members,
  showBio = true,
}: {
  members: TeamMember[];
  showBio?: boolean;
}) {
  return (
    <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {members.map((member) => (
        <li key={member.name} className="h-full">
          {member.profile ? (
            <LeadershipBioCard
              initials={member.name}
              role={member.role}
              profile={member.profile}
            />
          ) : (
            <TeamCard
              name={member.name}
              role={member.role}
              bio={showBio ? member.bio : ""}
              image={member.image}
              imagePosition={member.imagePosition}
              href={member.href}
            />
          )}
        </li>
      ))}
    </ul>
  );
}

export function AboutTeam() {
  return (
    <section className="bg-white px-4 pb-16 md:pb-24">
      <div className="mx-auto max-w-6xl space-y-16">
        <ImpactReportCta />

        <div id="workers-collective" className="scroll-mt-24">
          <h2 className="font-bebas text-3xl text-dark-blue sm:text-4xl md:text-5xl">
            Workers Collective
          </h2>
          <p className="mx-auto mt-8 max-w-4xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            As a democratic and worker-led organization, we share in distributed
            decision-making across <b>Working Groups</b> and the{" "}
            <b>Steering Committee</b>, which is elected by the <b>Assembly</b>{" "}
            of all members.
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
            . In the model of sociocracy, we value worker solidarity, mutual
            aid, and organize to empower leadership by directly impacted workers
            across diverse experiences and fields.
          </p>
          <br />
          <TeamGrid members={WORKING_GROUPS} />
        </div>

        <div>
          <h2 className="font-bebas text-3xl text-dark-blue sm:text-4xl md:text-5xl">
            Leadership Team &amp; Organizers
          </h2>
          <LeadershipPhotoStrip
            members={photoStripMembers(CORE_TEAM, PHOTO_STRIP_ORDER)}
          />
          <p className="mt-4 max-w-4xl text-xs leading-relaxed text-muted-foreground">
            Click to read bios. Names are displayed as initials to protect the
            privacy of certain members of our all-volunteer team. We are
            currently seeking funding to hire full-time staff organizers to help
            expand our programming and organizing capacity.
          </p>
          <TeamGrid members={CORE_TEAM} showBio={false} />
        </div>
      </div>
    </section>
  );
}
