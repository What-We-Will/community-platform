import type { ProgramScheduleLink } from "@/lib/program-pages";

const linkClassName =
  "font-medium text-primary-orange underline underline-offset-2 hover:text-primary-orange-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-orange";

function escapePattern(text: string) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** Renders `text` with each link's label turned into a new-tab link. */
export function LinkedText({ text, links }: { text: string; links: ProgramScheduleLink[] }) {
  const pattern = new RegExp(`(${links.map((link) => escapePattern(link.label)).join("|")})`);

  return text.split(pattern).map((part) => {
    const link = links.find((item) => item.label === part);
    if (!link) return part;

    return (
      <a
        key={link.href}
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
        className={linkClassName}
      >
        {part}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  });
}
