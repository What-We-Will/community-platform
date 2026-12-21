import Image from "next/image";
import { ArrowLeftRight } from "lucide-react";

import {
  LeadershipBioDialog,
  type LeadershipProfile,
} from "@/components/about/leadership-bio-card";

type PhotoProfile = LeadershipProfile & { image: string };
export type PhotoMember = { role: string; profile: PhotoProfile };

/** First name only: "Sabrina S, PMP | Program Management" -> "Sabrina". */
export function photoName(name: string) {
  return name
    .trim()
    .split(/\s+/)[0]
    .replace(/[,|]+$/, "");
}

/** Caption under a photo: first name, plus pronouns when given. */
export function photoLabel(profile: LeadershipProfile) {
  const name = photoName(profile.name);
  return profile.pronouns ? `${name} (${profile.pronouns})` : name;
}

export function hasPhoto(profile: LeadershipProfile): profile is PhotoProfile {
  return Boolean(profile.image);
}

export function LeadershipPhotoStrip({ members }: { members: PhotoMember[] }) {
  if (members.length === 0) return null;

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
          {members.map(({ role, profile }) => (
            <li key={profile.name} className="w-40 shrink-0 snap-start sm:w-44">
              <LeadershipBioDialog role={role} profile={profile}>
                <button
                  type="button"
                  className="group block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-orange"
                >
                  <span className="relative isolate block aspect-[4/5] overflow-hidden rounded-xl border border-border bg-muted transition-shadow group-hover:shadow-md">
                    <Image
                      src={profile.image}
                      alt=""
                      fill
                      className={`object-cover grayscale transition-[filter] duration-300 group-hover:grayscale-0 group-focus-visible:grayscale-0 ${profile.imagePosition ?? "object-[center_18%]"}`}
                      sizes="(min-width: 640px) 176px, 160px"
                    />
                    {/* Slate-blue tint (the site accent blue): keeps the photo's light and dark, swaps its colour. */}
                    <span
                      aria-hidden
                      className="pointer-events-none absolute inset-0 bg-accent-blue mix-blend-color transition-opacity duration-300 group-hover:opacity-0 group-focus-visible:opacity-0"
                    />
                  </span>
                  <span className="mt-2 block text-sm font-semibold text-dark-blue decoration-primary-orange/50 underline-offset-4 group-hover:underline">
                    {photoLabel(profile)}
                    <span className="sr-only"> - open biography</span>
                  </span>
                </button>
              </LeadershipBioDialog>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
