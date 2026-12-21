import Image from "next/image";
import Link from "next/link";

const RESIST_URL = "https://www.resist.org";

export function ResistFundNote() {
  return (
    <div className="mt-10">
      <Link
        href={RESIST_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Resist Fund (opens in a new tab)"
        className="inline-block rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-orange"
      >
        <Image
          src="/images/partners/resist-logo.svg"
          alt=""
          width={1816}
          height={511}
          className="h-12 w-auto"
        />
      </Link>
      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
        We received our first emergency action grant to bring Oracle workers to
        speak against an Oracle data center being built in New Mexico, which
        cost these workers their jobs. We have upcoming projects, actions, and
        organizing toolkits for layoff crisis support and international
        solidarity with contract data annotation workers, and a Knowledge
        Workers Bill of Rights, in 2027, thanks to a $10,000 grant from{" "}
        <Link
          href={RESIST_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-primary-orange underline underline-offset-2 hover:text-primary-orange-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-orange"
        >
          Resist Fund
          <span className="sr-only"> (opens in a new tab)</span>
        </Link>
        .
      </p>
    </div>
  );
}
