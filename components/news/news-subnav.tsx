"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const TABS = [
  { label: "News & Updates", href: "/news" },
  { label: "Newsletter", href: "/news/newsletter" },
];

export function NewsSubnav() {
  const pathname = usePathname();
  return (
    <div className="border-b border-border bg-white">
      <div className="mx-auto flex max-w-6xl gap-1 px-4">
        {TABS.map((tab) => {
          const active = pathname === tab.href;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`-mb-px border-b-2 px-4 py-3 text-sm font-medium transition-colors ${
                active
                  ? "border-primary-orange text-primary-orange"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab.label}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
