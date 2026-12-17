"use client";

import Image from "next/image";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export type LeadershipProfile = {
  name: string;
  image: string;
  imagePosition?: string;
  paragraphs: string[];
};

export function LeadershipBioCard({
  initials,
  role,
  profile,
}: {
  initials: string;
  role: string;
  profile: LeadershipProfile;
}) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          className="group flex h-full min-w-0 w-full cursor-pointer flex-col overflow-hidden rounded-xl border border-primary-orange/25 bg-card p-4 text-left shadow-sm transition-colors hover:border-primary-orange/50 hover:bg-primary-orange/[0.04] hover:shadow-md focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-orange"
        >
          <h3 className="break-words font-semibold text-foreground decoration-primary-orange/50 underline-offset-4 group-hover:underline">
            {initials}
          </h3>
          <p className="mt-1 break-words text-sm font-medium text-primary-orange">{role}</p>
          <span className="sr-only">Open biography</span>
        </button>
      </DialogTrigger>
      <DialogContent className="flex max-h-[calc(100svh-1.25rem)] w-[calc(100%-1.25rem)] flex-col gap-0 overflow-hidden p-0 sm:max-h-[min(40rem,calc(100dvh-2rem))] sm:max-w-xl">
        <div className="flex shrink-0 items-center gap-4 px-5 pt-5 pr-12">
          <div className="relative size-20 shrink-0 overflow-hidden rounded-lg bg-muted sm:size-28">
            <Image
              src={profile.image}
              alt=""
              fill
              className={`object-cover ${profile.imagePosition ?? "object-[center_18%]"}`}
              sizes="(min-width: 640px) 112px, 80px"
            />
          </div>
          <DialogHeader className="min-w-0 justify-center text-left">
            <DialogTitle className="text-xl text-dark-blue">{profile.name}</DialogTitle>
          </DialogHeader>
        </div>
        <p className="shrink-0 px-5 pt-3 text-sm font-medium text-pretty text-primary-orange">{role}</p>
        <DialogDescription className="sr-only">Biography of {profile.name}</DialogDescription>
        <div className="mt-4 min-h-0 overflow-y-auto overscroll-contain px-5 pb-5">
          <div className="space-y-4 text-sm leading-relaxed text-pretty text-muted-foreground">
            {profile.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
