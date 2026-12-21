import { corePrograms, navProgramLinks } from "./programs";
import { programPages, programPath } from "./program-pages";

describe("program pages", () => {
  it("lists the four orientation programs in the Our Programs menu", () => {
    expect(navProgramLinks.map((link) => link.label)).toEqual([
      "Community Job Support",
      "Layoff Support & Organizing",
      "Participatory Action Research",
      "Policy Advocacy & Public Education",
    ]);
  });

  it("links the AI Commons Project heading and slide to aicommonsproject.org", () => {
    const page = programPages.find((item) => item.slug === "community-job-support");
    const section = page?.sections.find((item) => item.heading === "AI Commons Project");

    expect(section?.headingHref).toBe("https://aicommonsproject.org");
    expect(section?.imageHref).toBe("https://aicommonsproject.org");
  });

  it("nests Schedule, Skillshares and AI Commons Project under Community Job Support", () => {
    const jobs = navProgramLinks.find((link) => link.label === "Community Job Support");
    expect(jobs?.children?.map((link) => link.label)).toEqual(["Schedule", "Skillshares", "AI Commons Project"]);
  });

  it("nests the layoff guide and mass call under Layoff Support & Organizing", () => {
    const layoff = navProgramLinks.find((link) => link.label === "Layoff Support & Organizing");
    expect(layoff?.children?.map((link) => link.label)).toEqual([
      "Layoff Resource Guide",
      "Mass Call",
    ]);
  });

  it("links Tech Workers Speak Out and the WARN Layoff Tracker from the Participatory Action Research menu", () => {
    const research = navProgramLinks.find((link) => link.label === "Participatory Action Research");
    expect(research?.children).toEqual([
      { label: "Tech Workers Speak Out", href: "/reports/tech-workers-speak-out.pdf", external: true },
      {
        label: "WARN Layoff Tracker",
        href: "/programs/participatory-action-research#warn-layoff-tracker",
        external: false,
      },
    ]);

    const page = programPages.find((item) => item.slug === "participatory-action-research");
    expect(page?.toolLink?.id).toBe("warn-layoff-tracker");
    expect(page?.toolLink?.href).toBe("https://warn-tracker.streamlit.app");
    expect(page?.toolLink?.image.src).toBe("/images/programs/warn-layoff-tracker.webp");
  });

  it("nests Washington D.C. Convenings, California Legislation and Conferences under Policy Advocacy", () => {
    const policy = navProgramLinks.find((link) => link.label === "Policy Advocacy & Public Education");
    expect(policy?.children?.map((link) => link.label)).toEqual([
      "Washington D.C. Convenings",
      "California Legislation",
      "Conferences",
    ]);
  });

  it("points the Policy Advocacy sub-links at real section headings on the page", () => {
    const policy = programPages.find((item) => item.slug === "policy-advocacy");
    const headingIds = policy?.sections.map((section) =>
      section.heading.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    );
    const links = navProgramLinks.find((link) => link.label === "Policy Advocacy & Public Education");
    const anchors = links?.children?.map((link) => link.href.split("#")[1]);

    expect(anchors?.[0]).toBe("dc-convenings"); // id set in components/programs/dc-convenings.tsx
    expect(headingIds).toContain(anchors?.[1]);
    expect(headingIds).toContain(anchors?.[2]);
  });

  it("points each program page at an existing front-page program", () => {
    for (const page of programPages) {
      const program = corePrograms.find((item) => item.id === page.coreProgramId);
      expect(program?.pageHref).toBe(programPath(page));
      expect(page.leadImage?.src.startsWith("/images/programs/")).toBe(true);
    }
  });

  it("lists Community Job Support programming as a schedule with a time for each row", () => {
    const page = programPages.find((item) => item.slug === "community-job-support");
    const programming = page?.sections.find((section) => section.heading === "Schedule");

    expect(programming?.schedule?.map((row) => row.name)).toEqual([
      "Daily Standups",
      "Job Search Support Program",
      "Co-Working Sessions",
      "Skillshare Workshops & Book Club",
      "Mixers and Game Nights",
    ]);
    expect(programming?.schedule?.every((row) => typeof row.time === "string")).toBe(true);
    expect(programming?.schedule?.find((row) => row.name === "Job Search Support Program")?.time).toBe(
      "2 groups meeting currently throughout the week.\nEach session runs on a 10-week cycle. Groups are currently not open to new members until the next cycle.",
    );
    expect(
      programming?.schedule
        ?.filter((row) => row.link)
        .map((row) => row.link?.href),
    ).toEqual([
      "https://tinyurl.com/calendarWWW",
      "https://tinyurl.com/calendarWWW",
      "https://tinyurl.com/calendarWWW",
    ]);
    expect(page?.photos).toEqual([
      {
        src: "/images/programs/community-job-support-gathering.jpg",
        alt: "Community Job Support members gathered around a dinner table.",
        width: 962,
        height: 448,
      },
    ]);
    expect(page?.skillshareVideos?.map((video) => video.title)).toEqual([
      "Using Local AI for Resume and Job Search in 2026",
      "Careful Coding with AI",
    ]);
  });

  it("embeds the Tech Equity policy paper on Participatory Action Research", () => {
    const page = programPages.find((item) => item.slug === "participatory-action-research");

    expect(page?.sections.some((section) => section.heading === "The research")).toBe(false);
    expect(page?.documentEmbed).toEqual({
      src: "/reports/tech-workers-speak-out.pdf",
      title: "Tech Workers Speak Out: Anxious and Overworked in the Age of AI",
    });
    expect(page?.compactDocument).toEqual({
      heading: "TWC Zine",
      src: "https://techworkerscoalition.org/assets/files/tendrils_issue_1_compressed.pdf",
      title: "Tendrils: Tech Workers Organizing in the End Times",
      articleHref:
        "https://techworkerscoalition.org/blog/2026/10/28/tendrils-tech-workers-organizing-in-the-end-times/",
      afterTitle: "is a project we helped initiate with the Tech Workers Coalition.",
      description:
        "This issue shares stories from organizers doing the daily work of the tech labor movement, and how we keep taking collective action when the industry is built to drain that commitment.",
    });
  });

  it("lists resource links on Layoff Support", () => {
    const page = programPages.find((item) => item.slug === "layoff-support");
    const campaigns = page?.sections.find((section) => section.heading === "Resource Links");

    expect(campaigns?.scheduleColumns?.time).toBe("Date");
    expect(campaigns?.scheduleColumns?.extra).toEqual([
      "Company Resource Guide",
      "Event Program",
    ]);
    expect(campaigns?.schedule?.map((row) => {
      const guide = row.extra?.[0];
      return typeof guide === "string" ? guide : guide?.href ?? "";
    })).toEqual([
      "",
      "https://movement.wwwrise.org/WWW%20Oracle%20Layoff%20Resource%20Guide.pdf",
      "https://movement.wwwrise.org/WWW%20Meta%20Layoff%20Resource%20Guide.pdf",
      "https://movement.wwwrise.org/Microsoft%20VEO%20Resource%20Guide.pdf",
    ]);
    expect(page?.slidesHeading).toBe("Meta Solidarity Videos");
    expect(page?.slidesNote).toBe(
      "From Cory Doctorow, Simone Robutti (Tech Workers Coalition), Dr. Karina Ripley (LaborTech Research Network), Tim Newman (Tech Equity), Alphabet Workers Union organizer, and others",
    );
    expect(page?.slidesVideo?.youtubeId).toBe("WbQeZ1Ued4Y");
    expect(page?.resourceEmbed?.heading).toBe(
      "Oracle Collective Severance Negotiation Campaign",
    );
    expect(page?.resourceEmbed?.pdfSrc).toBe(
      "https://movement.wwwrise.org/WWW%20Oracle%20Layoff%20Resource%20Guide.pdf",
    );
    expect(page?.resourceEmbed?.article.href).toBe(
      "https://time.com/article/2026/04/30/oracle-layoffs-ai-tech-jobs/",
    );
    expect(campaigns?.schedule?.map((row) => row.name)).toEqual([
      "Amazon & Washington Post",
      "Oracle",
      "Meta",
      "Microsoft",
    ]);
    expect(campaigns?.schedule?.map((row) => row.time)).toEqual([
      "Feb.\u00a022",
      "Apr.\u00a011",
      "May\u00a021",
      "Nov.\u00a022\nDec.\u00a07",
    ]);
    expect(campaigns?.schedule?.map((row) => {
      const eventProgram = row.extra?.[1];
      return typeof eventProgram === "string" ? eventProgram : eventProgram?.href;
    })).toEqual([
      "https://movement.wwwrise.org/amazonWapo",
      "https://movement.wwwrise.org/oracle",
      "https://movement.wwwrise.org/meta",
      "https://movement.wwwrise.org",
    ]);
    expect(page?.agendaImage?.src).toBe("/images/programs/layoff-event-agenda.jpg");
    expect(page?.slidesEmbed?.src).toBe(
      "https://www.canva.com/design/DAHKTaDseLk/C3b2eES-IKhvfsY_pJgMDQ/view?embed",
    );
    expect(page?.intro?.[2]).toBe(
      "In 2026, we've brought together 1500+ workers during mass layoffs at Amazon, Washington Post, Oracle, Meta, and Microsoft. Here are some of the resources we provided:",
    );
    expect(page?.closingNote).toMatch(/Theory of Change/);
    expect(page?.closingHighlight).toBe("fight A.I. job displacement");
    expect(page?.videoBandHeading).toBe(
      "Video from Our Launch Event (Mass Call, Feb. 22)",
    );
    expect(page?.skillshareVideos).toEqual([
      {
        title: "Mass Call: Amazon and Tech Worker Coalition and Washington Post Tech Guild",
        youtubeId: "rY3DtTztFgQ",
      },
    ]);
  });

  it("lists the Senate HELP Committee convening with the Oracle workers letter on the policy page", () => {
    const page = programPages.find((item) => item.slug === "policy-advocacy");

    expect(page?.convenings).toEqual([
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
              "Republican and Democratic politicians came together in Washington with panelists ranging from tech experts to parents to faith leaders, all agreeing on one thing: artificial intelligence must not run wild.",
          },
        ],
      },
    ]);
  });

  it("lists a Conferences section after Federal Policy with linked conferences and two photos", () => {
    const page = programPages.find((item) => item.slug === "policy-advocacy");
    const headings = page?.sections.map((section) => section.heading);
    const conferences = page?.sections.find((section) => section.heading === "Conferences");

    expect(headings?.indexOf("Conferences")).toBe((headings?.indexOf("Federal Policy 2027") ?? -2) + 1);
    expect(conferences?.paragraphs).toEqual([
      "We also presented workshops and spoke on panels at the Take Back Tech, Circuit Breakers, and BIEN conferences in 2026.",
    ]);
    expect(conferences?.paragraphLinks).toEqual([
      { label: "Take Back Tech", href: "https://www.takebacktech.com/" },
      { label: "Circuit Breakers", href: "https://techworkerscoalition.org/circuit-breakers/" },
      { label: "BIEN", href: "https://bien2026.net/" },
    ]);
    expect(conferences?.photos?.map((photo) => photo.src)).toEqual([
      "/images/programs/conference-group-photo.jpg",
      "/images/programs/take-back-tech-workshop.jpg",
    ]);
  });

  it("embeds the No Robo Bosses Instagram reel on the policy page", () => {
    const page = programPages.find((item) => item.slug === "policy-advocacy");
    const california = page?.sections.find((section) => section.heading === "2026 California Policy Priorities");

    expect(california?.instagramReel).toEqual({
      permalink: "https://www.instagram.com/www_rise/reel/DWXMycXE_Nj/",
      title: "No Robo Bosses Act explainer from What We Will on Instagram",
    });
  });
});
