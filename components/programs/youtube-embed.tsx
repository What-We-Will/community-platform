"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import type { ProgramVideo } from "@/lib/program-pages";

export function YouTubeEmbed({ video }: { video: ProgramVideo }) {
  const [playing, setPlaying] = useState(false);
  const [poster, setPoster] = useState(
    `https://i.ytimg.com/vi/${video.youtubeId}/maxresdefault.jpg`,
  );

  return (
    <figure className="w-full min-w-0 overflow-hidden rounded-lg border border-border bg-white">
      <div className="relative aspect-video bg-black">
        {playing ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            className="absolute inset-0 cursor-pointer"
            onClick={() => setPlaying(true)}
          >
            <img
              src={poster}
              alt=""
              className="h-full w-full object-contain"
              onError={() =>
                setPoster(`https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`)
              }
            />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex size-16 items-center justify-center rounded-full bg-primary-orange text-white shadow-md">
                <Play className="ml-1 size-7 fill-current" aria-hidden />
              </span>
            </span>
            <span className="sr-only">Play {video.title}</span>
          </button>
        )}
      </div>
      <figcaption className="px-3 py-2 text-sm font-medium text-dark-blue">
        {video.title}
      </figcaption>
    </figure>
  );
}
