import { programPages, programPath } from "@/lib/program-pages";

export type ProgramIconKey =
  | "heartHandshake"
  | "handshake"
  | "handHelping"
  | "handFist";

export type ProgramCampaign = {
  title: string;
  location: string;
  status: string;
  href?: string;
};

export type ProgramSummaryLink = {
  label: string;
  href: string;
};

export type Program = {
  id: string;
  title: string;
  tagline: string;
  summary: string;
  summaryLink?: ProgramSummaryLink;
  icon: ProgramIconKey;
  highlights: string[];
  campaigns?: ProgramCampaign[];
  pageHref?: string;
  barClass: string;
  textClass: string;
  iconClass: string;
  panelAccentClass: string;
};

export const corePrograms: Program[] = [
  {
    id: "crisis-support",
    title: "Layoff Support & Worker Organizing",
    tagline:
      "Legal and healthcare referrals, community resource channels, and collective bargaining",
    summary:
      "In 2026, we've brought together 1500+ workers during mass layoffs at Amazon, Washington Post, Oracle, Meta, and Microsoft. Here are some of the resources we provided:",
    pageHref: "/programs/layoff-support",
    icon: "heartHandshake",
    highlights: [
      "Secure channels to reconnect with colleagues after a layoff",
      "Referrals to legal, immigration, and healthcare resources",
      "Workshops on severance negotiation, unemployment benefits navigation, COBRA / Medicare / marketplace  health insurance plans, WARN Act & OWBPA rights",
      "Peer support and mutual aid, with access to financial assistance during your job transition through the AI Dividend / AI Commons Project with the Fund for Guaranteed Income",
      "Fight information asymmetry by collectively aggregating OWBPA and severance data to identify unfair or discriminatory practices",
      "Organize strategic media storytelling and collective bargaining with solidarity and support from other worker groups",
    ],
    barClass: "bg-primary-orange",
    textClass: "text-white",
    iconClass: "text-white",
    panelAccentClass: "border-primary-orange/30 bg-primary-orange/5",
  },
  {
    id: "workforce-development",
    title: "Community Job Search",
    tagline: "Daily standups, Job Search support groups, Skillshare workshops, and daily Coworking sessions",
    summary:
      "We run daily programming for unemployed workers to provide space for mutual aid and community-building.",
    pageHref: "/programs/community-job-support",
    icon: "handshake",
    highlights: [
      "Peer support groups, unemployment resources, and job search support. Games and fun events.",
      "Career transition guidance, workers' rights workshops",
      "Project-based learning and mentorship connections",
      "Community job referrals and mutual aid network",

      "Skillshares on local and open source AI development, small fine-tuned language models, and open source projects to build alternative, human-centered technology",
    ],
    barClass: "bg-accent-gold",
    textClass: "text-dark-blue",
    iconClass: "text-dark-blue",
    panelAccentClass: "border-accent-gold/40 bg-accent-gold/10",
  },
  {
    id: "media-research",
    title: "Participatory Research & Media",
    tagline: "Nothing about us without us. Policy research led by directly impacted workers.",
    summary:
      "We document the impact of AI on workers through participatory action research, publish worker stories, and organize public education events. See Our Publication interviewing 370+ workers in collaboration with Tech Equity in December 2026.",
    summaryLink: {
      label: "Our Publication",
      href: "https://techequity.us/2026/12/07/tech-workers-speak-out/",
    },
    pageHref: "/programs/participatory-action-research",
    icon: "handHelping",
    highlights: [
      "Participatory action research with TechEquity on the experiences and concerns of AI-displaced workers",
      "Weekly newsletter with layoff tracking and job market analysis",
      "Thought leadership: long-form interviews with organizers, academics, and policy experts",
      "Short-form media: layoff diaries, AI myths exposed, know-your-rights in 60 seconds",
      "Developing workers' rights curriculum on labor law and history, AI policy, civic tech, and organizing fundamentals for workers displaced by AI",
      "Informing our advocacy efforts in 2026 and 2027 with data and stories from workers displaced by AI",
    ],
    barClass: "bg-accent-blue",
    textClass: "text-white",
    iconClass: "text-white",
    panelAccentClass: "border-accent-blue/30 bg-accent-blue/5",
  },
  {
    id: "advocacy",
    title: "Policy Advocacy & Public Education",
    tagline: "Worker Storytelling, Media Training, Op-Ed Workshops, and Public Events",
    summary:
      "We spend a limited time on broad policy research before gaining 501(c)4 status, and support coalitions in CA and NY to win stronger layoff protections, expanded unemployment insurance, portable benefits, and worker voice in AI governance.",
    pageHref: "/programs/policy-advocacy",
    icon: "handFist",
    highlights: [
      "We engage in policy research and public education workshops to inform workers about their rights and the broader AI policy landscape",
      "Worker storytelling workshops, media training, and op-ed writing to share our experiences with coalition partners and the public",
      "Exploring various policy models for redistributive income stabilization, AI legislation, strengthened WARN notification and unemployment insurance",
      "Coalition-building with allied labor orgs, to build a broader U.S. and international movement against unregulated AI, mass unemployment and fight for a stronger social safety net",
    ],
    campaigns: [
      {
        title: "No Robo Bosses Act",
        location: "California",
        status: "We joined the California Labor Federation and Tech Equity for a Lobby Day in Sacramento, and shared worker stories with legislators, as part of this winning campaign that passed into law in 2026.",
        href: "/programs/no-robo-bosses",
      },
      {
        title: "Unemployment Insurance Coalition",
        location: "New York",
        status: "Supporting the slate of bills  and the omnibus bill in 2027 to strengthen the social safety net, as part of the NY UI Coalition",
      },
      {
        title: "Stability and Opportunity for Workers Act",
        location: "Federal",
        status: "2027 focus - Led by the National Employment Law Project and other coalition orgs",
      },
    ],
    barClass: "bg-accent-green",
    textClass: "text-dark-blue",
    iconClass: "text-dark-blue",
    panelAccentClass: "border-accent-green/40 bg-accent-green/10",
  },
];

type NavChildLink = { label: string; href: string; external: boolean };

const layoffSupportLinks: NavChildLink[] = [
  {
    label: "Layoff Resource Guide",
    href: "/resources/layoff-guide",
    external: false,
  },
  {
    label: "Mass Call",
    href: "https://movement.wwwrise.org",
    external: true,
  },
];

// Anchors on the Community Job Support page (section ids; the skillshare video band is "skillshares").
const communityJobSupportLinks: NavChildLink[] = [
  { label: "Schedule", href: "/programs/community-job-support#schedule", external: false },
  { label: "Skillshares", href: "/programs/community-job-support#skillshares", external: false },
  { label: "AI Commons Project", href: "/programs/community-job-support#ai-commons-project", external: false },
];

const participatoryResearchLinks: NavChildLink[] = [
  {
    label: "Tech Workers Speak Out",
    href: "/reports/tech-workers-speak-out.pdf",
    external: true,
  },
  {
    label: "WARN Layoff Tracker",
    href: "/programs/participatory-action-research#warn-layoff-tracker",
    external: false,
  },
];

// Anchors on the Policy page (heading ids are slugs of the section headings).
const policyAdvocacyLinks: NavChildLink[] = [
  { label: "Washington D.C. Convenings", href: "/programs/policy-advocacy#dc-convenings", external: false },
  {
    label: "California Legislation",
    href: "/programs/policy-advocacy#2026-california-policy-priorities",
    external: false,
  },
  { label: "Conferences", href: "/programs/policy-advocacy#conferences", external: false },
];

const navChildrenBySlug: Record<string, NavChildLink[]> = {
  "community-job-support": communityJobSupportLinks,
  "layoff-support": layoffSupportLinks,
  "participatory-action-research": participatoryResearchLinks,
  "policy-advocacy": policyAdvocacyLinks,
};

export const navProgramLinks = programPages.map((page) => ({
  label: page.navLabel,
  href: programPath(page),
  external: false as const,
  children: navChildrenBySlug[page.slug],
}));
