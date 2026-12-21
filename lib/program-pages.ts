export type ProgramImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type ProgramScheduleLink = { label: string; href: string };

export type ProgramScheduleCell = string | ProgramScheduleLink;

export type ProgramScheduleRow = {
  name: string;
  time: string;
  link?: ProgramScheduleLink;
  extra?: ProgramScheduleCell[];
};

export type ProgramSlideSection = {
  heading: string;
  /** Makes the heading an external link. */
  headingHref?: string;
  /** Makes the section image an external link. */
  imageHref?: string;
  intro?: string;
  items?: string[];
  schedule?: ProgramScheduleRow[];
  scheduleColumns?: { name: string; time: string; extra?: string[] };
  paragraphs?: string[];
  paragraphLinks?: ProgramScheduleLink[];
  photos?: ProgramImage[];
  infoLink?: { before: string; href: string };
  image?: ProgramImage;
  instagramReel?: { permalink: string; title: string };
};

export type ProgramVideo = {
  title: string;
  youtubeId: string;
};

export type ProgramSlidesEmbed = {
  src: string;
  title: string;
};

export type ProgramResourceEmbed = {
  heading: string;
  pdfSrc: string;
  pdfTitle: string;
  article: ProgramScheduleLink;
};

export type ProgramConveningArticle = {
  event: string;
  outlet: string;
  headline: string;
  href: string;
  excerpt: string;
};

export type ProgramConvening = {
  title: string;
  description: string;
  descriptionLinks?: ProgramScheduleLink[];
  document?: { intro: string; src: string; title: string };
  articles?: ProgramConveningArticle[];
};

export type ProgramToolLink = {
  /** Anchor id for the block, so the menu can link to it. */
  id: string;
  heading: string;
  description?: string;
  href: string;
  image: ProgramImage;
};

export type ProgramPage = {
  coreProgramId: string;
  slug: string;
  navLabel: string;
  title: string;
  leadImage?: ProgramImage;
  photos?: ProgramImage[];
  agendaImage?: ProgramImage;
  slidesEmbed?: ProgramSlidesEmbed;
  slidesVideo?: ProgramVideo;
  slidesHeading?: string;
  slidesNote?: string;
  resourceEmbed?: ProgramResourceEmbed;
  documentEmbed?: { src: string; title: string };
  /** External tool shown as a clickable screenshot at the bottom of the page. */
  toolLink?: ProgramToolLink;
  convenings?: ProgramConvening[];
  /** Draw a divider bar above each section and the "Our Team's Work" block. */
  dividedSections?: boolean;
  compactDocument?: {
    heading: string;
    src: string;
    title: string;
    articleHref: string;
    afterTitle: string;
    description: string;
  };
  sections: ProgramSlideSection[];
  skillshareVideos?: ProgramVideo[];
  videoBandHeading?: string;
  intro?: string[];
  closingNote?: string;
  closing?: string;
  closingHighlight?: string;
};

const aiCommonsHref = "https://aicommonsproject.org";
const calendarHref = "https://tinyurl.com/calendarWWW";
const calendarLink = { label: "Calendar", href: calendarHref };

const slide = (src: string, alt: string): ProgramImage => ({
  src,
  alt,
  width: 1440,
  height: 809,
});

export const programPages: ProgramPage[] = [
  {
    coreProgramId: "workforce-development",
    slug: "community-job-support",
    navLabel: "Community Job Support",
    title: "Community Job Support",
    leadImage: slide(
      "/images/programs/community-job-support.webp",
      "Community Job Support programming slide from member orientation, listing standups, mixers, co-working, job search council, and skillshares.",
    ),
    photos: [
      {
        src: "/images/programs/community-job-support-gathering.jpg",
        alt: "Community Job Support members gathered around a dinner table.",
        width: 962,
        height: 448,
      },
    ],
    sections: [
      {
        heading: "Schedule",
        schedule: [
          { name: "Daily Standups", time: "M-F at 8am PT / 11am ET" },
          {
            name: "Job Search Support Program",
            time: "2 groups meeting currently throughout the week.\nEach session runs on a 10-week cycle. Groups are currently not open to new members until the next cycle.",
          },
          { name: "Co-Working Sessions", time: "Daily, various times, see Calendar.", link: calendarLink },
          { name: "Skillshare Workshops & Book Club", time: "Ad Hoc, See Calendar", link: calendarLink },
          { name: "Mixers and Game Nights", time: "Ad Hoc, See Calendar", link: calendarLink },
        ],
      },
      {
        heading: "AI Commons Project",
        headingHref: aiCommonsHref,
        imageHref: aiCommonsHref,
        image: slide(
          "/images/programs/ai-commons.webp",
          "AI Commons Program slide describing monthly cash support with the Fund for Guaranteed Income.",
        ),
        infoLink: {
          before: "For more information, visit:",
          href: "https://mydividend.ai",
        },
        paragraphs: [
          "A.I. was built on all of our human intellectual labor, and we deserve a share of the profits made by AI companies that are actively displacing workers.",
          "We co-designed and helped to pilot the first 'basic income' program in the world to address AI displacement, supporting workers who have been directly displaced by AI with $1000/month for 12 months during their career transitions",
        ],
      },
    ],
    skillshareVideos: [
      {
        title: "Using Local AI for Resume and Job Search in 2026",
        youtubeId: "LpvaF4gtsNU",
      },
      {
        title: "Careful Coding with AI",
        youtubeId: "usAYbbVI2i4",
      },
    ],
  },
  {
    coreProgramId: "crisis-support",
    slug: "layoff-support",
    navLabel: "Layoff Support & Organizing",
    title: "Layoff Support & Organizing",
    leadImage: slide(
      "/images/programs/layoff-support.webp",
      "Layoff Support and Worker Organizing 2026 slide showing past campaigns with Amazon, the Washington Post, Oracle, Meta, and Microsoft.",
    ),
    agendaImage: {
      src: "/images/programs/layoff-event-agenda.jpg",
      alt: "Agenda for the layoff support call: what the call covers, connection circles, workers' stories, and breakout rooms.",
      width: 1024,
      height: 509,
    },
    slidesEmbed: {
      src: "https://www.canva.com/design/DAHKTaDseLk/C3b2eES-IKhvfsY_pJgMDQ/view?embed",
      title: "Layoff support event slides",
    },
    slidesVideo: {
      title: "Meta Layoff Mass Call Solidarity",
      youtubeId: "WbQeZ1Ued4Y",
    },
    slidesHeading: "Meta Solidarity Videos",
    slidesNote:
      "From Cory Doctorow, Simone Robutti (Tech Workers Coalition), Dr. Karina Ripley (LaborTech Research Network), Tim Newman (Tech Equity), Alphabet Workers Union organizer, and others",
    resourceEmbed: {
      heading: "Oracle Collective Severance Negotiation Campaign",
      pdfSrc: "https://movement.wwwrise.org/WWW%20Oracle%20Layoff%20Resource%20Guide.pdf",
      pdfTitle: "Oracle Layoff Resource Guide",
      article: {
        label:
          "'Everyone's a Line On a Spreadsheet:' Inside Oracle's Mass Layoffs and the Workers Fighting Back",
        href: "https://time.com/article/2026/04/30/oracle-layoffs-ai-tech-jobs/",
      },
    },
    sections: [
      {
        heading: "Resource Links",
        scheduleColumns: {
          name: "Campaign",
          time: "Date",
          extra: ["Company Resource Guide", "Event Program"],
        },
        schedule: [
          {
            name: "Amazon & Washington Post",
            time: "Feb.\u00a022",
            extra: ["", { label: "movement.wwwrise.org/amazonWapo", href: "https://movement.wwwrise.org/amazonWapo" }],
          },
          {
            name: "Oracle",
            time: "Apr.\u00a011",
            extra: [
              {
                label: "Oracle Layoff Resource Guide",
                href: "https://movement.wwwrise.org/WWW%20Oracle%20Layoff%20Resource%20Guide.pdf",
              },
              { label: "movement.wwwrise.org/oracle", href: "https://movement.wwwrise.org/oracle" },
            ],
          },
          {
            name: "Meta",
            time: "May\u00a021",
            extra: [
              {
                label: "Meta Layoff Resource Guide",
                href: "https://movement.wwwrise.org/WWW%20Meta%20Layoff%20Resource%20Guide.pdf",
              },
              { label: "movement.wwwrise.org/meta", href: "https://movement.wwwrise.org/meta" },
            ],
          },
          {
            name: "Microsoft",
            time: "Nov.\u00a022\nDec.\u00a07",
            extra: [
              {
                label: "Microsoft VEO Resource Guide",
                href: "https://movement.wwwrise.org/Microsoft%20VEO%20Resource%20Guide.pdf",
              },
              { label: "movement.wwwrise.org", href: "https://movement.wwwrise.org" },
            ],
          },
        ],
      },
    ],
    skillshareVideos: [
      {
        title: "Mass Call: Amazon and Tech Worker Coalition and Washington Post Tech Guild",
        youtubeId: "rY3DtTztFgQ",
      },
    ],
    videoBandHeading: "Video from Our Launch Event (Mass Call, Feb. 22)",
    intro: [
      "Tech workers are some of the earliest workers to experience the impact of A.I. displacement, due to heavy investment in A.I. infrastructure by Big Tech companies. We believe tech workers are in a position of leverage to demand change.",
      "As a new Worker Center project incubated by the Tech Workers Coalition, we are starting our movement-building by first organizing with tech workers, and then building coalition with workers across other sectors.",
      "In 2026, we've brought together 1500+ workers during mass layoffs at Amazon, Washington Post, Oracle, Meta, and Microsoft. Here are some of the resources we provided:",
    ],
    closingNote:
      "Our Theory of Change involves organizing workers across many different sectors, and building coalition with News Guild and Pro Publica journalists, writers in Hollywood, call center workers at the SEIU, and artists at outspoken organizations like Stop GenAI. As workers, we need to unite and come out onto the streets, in our local communities and in Washington D.C., to demand policies that prioritize economic justice.",
    closing:
      "Can you help us build a mass movement of workers to fight A.I. job displacement, strengthen worker power, and create a stronger social safety net?",
    closingHighlight: "fight A.I. job displacement",
  },
  {
    coreProgramId: "media-research",
    slug: "participatory-action-research",
    navLabel: "Participatory Action Research",
    title: "Participatory Action Research",
    leadImage: slide(
      "/images/programs/participatory-action-research.webp",
      "Participatory Action Research slide with the Tech Workers Speak Out report and a call for volunteers.",
    ),
    documentEmbed: {
      src: "/reports/tech-workers-speak-out.pdf",
      title: "Tech Workers Speak Out: Anxious and Overworked in the Age of AI",
    },
    compactDocument: {
      heading: "TWC Zine",
      src: "https://techworkerscoalition.org/assets/files/tendrils_issue_1_compressed.pdf",
      title: "Tendrils: Tech Workers Organizing in the End Times",
      articleHref:
        "https://techworkerscoalition.org/blog/2026/10/28/tendrils-tech-workers-organizing-in-the-end-times/",
      afterTitle: "is a project we helped initiate with the Tech Workers Coalition.",
      description:
        "This issue shares stories from organizers doing the daily work of the tech labor movement, and how we keep taking collective action when the industry is built to drain that commitment.",
    },
    toolLink: {
      id: "warn-layoff-tracker",
      heading: "WARN Layoff Tracker",
      description:
        "PAR Team organizer Josh S-R created this prototype for our WARN Layoff Tracker which compiles sources across various databases and helps integrate this into a more actionable format, for early layoff notifications and outreach planning.",
      href: "https://warn-tracker.streamlit.app",
      image: {
        src: "/images/programs/warn-layoff-tracker.webp",
        alt: "Screenshot of the WARN Act Layoff Tracker dashboard showing total layoffs, unique companies, and states affected, with filters for states, companies, and date range.",
        width: 1280,
        height: 536,
      },
    },
    sections: [],
  },
  {
    coreProgramId: "advocacy",
    slug: "policy-advocacy",
    navLabel: "Policy Advocacy & Public Education",
    title: "Policy Advocacy & Public Education",
    leadImage: slide(
      "/images/programs/policy-advocacy.webp",
      "Policy Advocacy and Public Education slide with photos of organizers on the Policy and Media teams.",
    ),
    dividedSections: true,
    convenings: [
      {
        title: "Senate HELP Committee & Senator Bernie Sanders' Team",
        description:
          "We brought together Oracle and Meta workers in June 2026 to meet with the Senate HELP Committee and Senator Bernie Sanders' team in a hearing on their experiences with AI surveillance and job displacement in their workplaces, to inform policy that the Sanders team is putting forth.",
        document: {
          intro: "Here is the letter submitted by Oracle workers to Sanders' staff, to which he responded that he would help advocate on their behalf.",
          src: "/reports/oracle-workers-letter-to-senator-sanders.pdf",
          title: "Oracle Workers Collective letter to Senator Sanders and the U.S. Senate HELP Committee",
        },
      },
      {
        title: "Policy Conferences in D.C.",
        description:
          "Members of our team were invited to participate in the Windfall Trust Labor and AI Conference in D.C. (June 2026) and the Future of Life Institute Pro-Human Assembly in D.C. (September 2026).\n\nRead press coverage of each event:",
        descriptionLinks: [
          {
            label: "Windfall Trust Labor and AI Conference in D.C. (June 2026)",
            href: "https://windfalltrust.org/scenarios/when-americas-economy-meets-ai",
          },
          {
            label: "Future of Life Institute Pro-Human Assembly in D.C. (September 2026)",
            href: "https://prohumanassembly.org/",
          },
        ],
        articles: [
          {
            event: "Windfall Trust Labor and AI Conference, D.C. (June 2026)",
            outlet: "The Wall Street Journal",
            headline: "Inside the Room Where America's Brightest Game Out How to Avoid an AI Apocalypse",
            href: "https://www.wsj.com/tech/ai/inside-the-room-where-americas-brightest-game-out-how-to-avoid-an-ai-apocalypse-9e5e8526",
            excerpt:
              "Inside a glass-encased building in downtown Washington, D.C., this past week, a group of experts hunkered down to strategize how to avoid the AI apocalypse that many doomsayers predict.",
          },
          {
            event: "Future of Life Institute Pro-Human Assembly, D.C. (September 2026)",
            outlet: "The Christian Science Monitor",
            headline: "From Bernie Sanders to Steve Bannon, diverse AI-safety advocates grow louder",
            href: "https://www.csmonitor.com/USA/Politics/2026/0916/anthropic-artificial-intelligence-risk-safety",
            excerpt:
              "Republican and Democratic politicians came together in Washington with panelists ranging from tech experts to parents to faith leaders, all agreeing on one thing: artificial intelligence must not run wild.",          },
        ],
      },
    ],
    sections: [
      {
        heading: "2026 California Policy Priorities",
        intro: "Brief overview of key bills and What We Will's stance.",
        image: slide(
          "/images/programs/california-policy.webp",
          "2026 California Policy Priorities slide covering workplace surveillance, surveillance pricing, the COMPETE Act, Health Care by Humans, and the No Robo Bosses Act.",
        ),
        items: [
          "AB 1883 — Workplace Surveillance Tools. Limits invasive workplace surveillance and restricts tools like facial, gait, and emotion recognition on the job. Support. Now law.",
          "AB 2564 — Surveillance Pricing. Prevents companies from using personal data and electronic surveillance to set individualized prices. Support. Update.",
          "AB 1776 — COMPETE Act. Strengthens California antitrust law to address monopoly power and harmful single-firm conduct. Broader competition bill; not AI-specific. Support. Now law.",
          "AB 2575 — Health Care by Humans Act. Preserves clinician judgment by allowing health workers to override harmful AI outputs in patient care. Support. Now law.",
          "SB 947 — No Robo Bosses Act of 2026. Stops employers from relying solely on automated systems to fire or discipline workers and requires human oversight. Already endorsed. Now law.",
          "Lobby Day with California Labor Federation & Tech Equity.",
        ],
        instagramReel: {
          permalink: "https://www.instagram.com/www_rise/reel/DWXMycXE_Nj/",
          title: "No Robo Bosses Act explainer from What We Will on Instagram",
        },
      },
      {
        heading: "Federal Policy 2027",
        image: slide(
          "/images/programs/federal-policy.webp",
          "Federal Policy 2027 slide for the Stability and Opportunity for Workers Act.",
        ),
        items: [
          "Stability & Opportunity for Workers Act",
          "Expand unemployment insurance.",
          "Provide job transition support and funding.",
          "Job Seeker's Guarantee - expand eligibility to students and underemployed (gig) workers.",
        ],
        paragraphs: [
          "We are part of a state-wide coalition in NY that advocates for similar UI expansion & protections.",
        ],
      },
      {
        heading: "Conferences",
        paragraphs: [
          "We also presented workshops and spoke on panels at the Take Back Tech, Circuit Breakers, and BIEN conferences in 2026.",
        ],
        paragraphLinks: [
          { label: "Take Back Tech", href: "https://www.takebacktech.com/" },
          { label: "Circuit Breakers", href: "https://techworkerscoalition.org/circuit-breakers/" },
          { label: "BIEN", href: "https://bien2026.net/" },
        ],
        photos: [
          {
            src: "/images/programs/conference-group-photo.jpg",
            alt: "Six organizers wearing conference badges stand together outdoors in front of a brick building.",
            width: 790,
            height: 602,
          },
          {
            src: "/images/programs/take-back-tech-workshop.jpg",
            alt: "Instagram story from What We Will's account showing speakers presenting a workshop on building worker power against the tech oligarchy at Take Back Tech, beside the Take Back Tech banner.",
            width: 577,
            height: 1024,
          },
        ],
      },
    ],
  },
];

export function getProgramPage(slug: string) {
  return programPages.find((page) => page.slug === slug);
}

export function programPath(page: ProgramPage) {
  return `/programs/${page.slug}`;
}
