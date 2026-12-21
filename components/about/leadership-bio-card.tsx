"use client";

import Image from "next/image";
import type { ReactNode } from "react";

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
  image?: string;
  imagePosition?: string;
  /** Shown next to the first name in the photo strip only, e.g. "they/them". */
  pronouns?: string;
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
    <LeadershipBioDialog role={role} profile={profile}>
      <button
        type="button"
        className="group flex h-full min-w-0 w-full cursor-pointer flex-col overflow-hidden rounded-xl border border-primary-orange/30 bg-primary-orange/[0.07] p-4 text-left shadow-sm transition-colors hover:border-primary-orange/50 hover:bg-primary-orange/[0.12] hover:shadow-md focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-orange"
      >
        <h3 className="break-words font-semibold text-foreground decoration-primary-orange/50 underline-offset-4 group-hover:underline">
          {initials}
        </h3>
        <p className="mt-1 break-words text-sm font-medium text-primary-orange">{role}</p>
        <span className="sr-only">Open biography</span>
      </button>
    </LeadershipBioDialog>
  );
}

/** The bio modal. `children` is the single element that opens it. */
export function LeadershipBioDialog({
  role,
  profile,
  children,
}: {
  role: string;
  profile: LeadershipProfile;
  children: ReactNode;
}) {
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="flex max-h-[min(48rem,calc(100svh-8rem))] w-[min(30rem,calc(100%-2rem))] max-w-[30rem] flex-col gap-0 overflow-hidden p-0 sm:w-[min(30rem,calc(100%-8rem))] sm:max-w-[30rem] [&_[data-slot=dialog-close]]:top-6 [&_[data-slot=dialog-close]]:right-6">
        <div className="flex shrink-0 items-center gap-5 px-10 pt-10 pr-16 sm:px-12 sm:pt-12">
          {profile.image ? (
            <div className="relative size-20 shrink-0 overflow-hidden rounded-lg bg-muted sm:size-28">
              <Image
                src={profile.image}
                alt=""
                fill
                className={`object-cover ${profile.imagePosition ?? "object-[center_18%]"}`}
                sizes="(min-width: 640px) 112px, 80px"
              />
            </div>
          ) : null}
          <DialogHeader className="min-w-0 justify-center text-left">
            <DialogTitle className="text-xl text-dark-blue">{profile.name}</DialogTitle>
          </DialogHeader>
        </div>
        <p className="shrink-0 px-10 pt-5 text-sm font-medium text-pretty text-primary-orange sm:px-12 sm:pt-6">{role}</p>
        <DialogDescription className="sr-only">Biography of {profile.name}</DialogDescription>
        <div className="mt-6 flex min-h-0 flex-1 flex-col px-10 pb-12 sm:px-12 sm:pb-16">
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain [scrollbar-width:thin] [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-border">
            <div className="space-y-4 pb-2 text-sm leading-relaxed text-pretty text-muted-foreground">
              {profile.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
