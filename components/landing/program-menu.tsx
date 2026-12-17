import type { ReactNode } from "react";
import Link from "next/link";
import { navProgramLinks } from "@/lib/programs";

function ProgramMenuLink({
  href,
  external,
  className,
  onNavigate,
  children,
}: {
  href: string;
  external: boolean;
  className: string;
  onNavigate?: () => void;
  children: ReactNode;
}) {
  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        onClick={onNavigate}
      >
        {children}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }

  return (
    <Link href={href} className={className} onClick={onNavigate}>
      {children}
    </Link>
  );
}

export function ProgramMenu({
  variant,
  onNavigate,
}: {
  variant: "desktop" | "mobile";
  onNavigate?: () => void;
}) {
  const itemClass =
    variant === "desktop"
      ? "block px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-primary-orange/5 hover:text-primary-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-orange"
      : "text-sm font-medium text-primary-orange/80 transition-colors hover:text-primary-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-orange";
  const childClass =
    variant === "desktop"
      ? "block py-2 pr-4 pl-8 text-sm text-foreground/80 transition-colors hover:bg-primary-orange/5 hover:text-primary-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-orange"
      : "pr-4 text-sm text-primary-orange/70 transition-colors hover:text-primary-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-orange";

  return navProgramLinks.map((item) => (
    <div key={item.href} className={variant === "mobile" ? "flex flex-col gap-2" : undefined}>
      <ProgramMenuLink
        href={item.href}
        external={item.external}
        className={itemClass}
        onNavigate={onNavigate}
      >
        {variant === "mobile" ? `└ ${item.label}` : item.label}
      </ProgramMenuLink>
      {item.children?.map((child) => (
        <ProgramMenuLink
          key={child.href}
          href={child.href}
          external={child.external}
          className={childClass}
          onNavigate={onNavigate}
        >
          {variant === "mobile" ? `└ └ ${child.label}` : child.label}
        </ProgramMenuLink>
      ))}
    </div>
  ));
}
