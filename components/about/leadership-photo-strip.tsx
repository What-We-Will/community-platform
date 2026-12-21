import Image from "next/image";
import { ArrowLeftRight } from "lucide-react";

import type { LeadershipProfile } from "@/components/about/leadership-bio-card";

type PhotoProfile = LeadershipProfile & { image: string };

/** First name only: "Sabrina S, PMP | Program Management" -> "Sabrina". */
export function photoName(name: string) {
  return name
    .trim()
    .split(/\s+/)[0]
    .replace(/[,|]+$/, "");
}

export function hasPhoto(profile: LeadershipProfile): profile is PhotoProfile {
  return Boolean(profile.image);
}

export function LeadershipPhotoStrip({
  profiles,
}: {
  profiles: PhotoProfile[];
}) {
  if (profiles.length === 0) return null;

  return (
    <div className="mt-6">
      <p className="mb-3 flex items-center gap-2 text-sm text-muted-foreground">
        <ArrowLeftRight aria-hidden className="size-4" />
        Scroll sideways to see more
      </p>
      {/* Webkit scrollbar styling (no `scrollbar-width`) keeps the bar visible on macOS. */}
      <div
        role="region"
        aria-label="Leadership team photos"
        tabIndex={0}
        className="overflow-x-auto overscroll-x-contain pb-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-orange [&::-webkit-scrollbar]:h-3 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-muted-foreground/50 [&::-webkit-scrollbar-track]:rounded-full [&::-webkit-scrollbar-track]:bg-muted"
      >
        <ul className="flex w-max snap-x gap-4">
          {profiles.map((profile) => (
            <li key={profile.name} className="w-40 shrink-0 snap-start sm:w-44">
              <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-border bg-muted">
                <Image
                  src={profile.image}
                  alt=""
                  fill
                  className={`object-cover ${profile.imagePosition ?? "object-[center_18%]"}`}
                  sizes="(min-width: 640px) 176px, 160px"
                />
              </div>
              <p className="mt-2 text-sm font-semibold text-dark-blue">
                {photoName(profile.name)}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
