"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import { track } from "@/lib/analytics";

/**
 * Click-to-play YouTube embed. Nothing from YouTube loads until the visitor presses play,
 * so a page with many videos stays fast. Uses the no-cookie domain.
 */
export function LiteYouTube({ id, title, short = false }: { id: string; title: string; short?: boolean }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-line-2 bg-brand ${
        short ? "aspect-[9/16]" : "aspect-video"
      }`}
    >
      {playing ? (
        <iframe
          className="absolute inset-0 size-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => {
            track("video_start", { video_id: id, video_title: title, video_provider: "youtube" });
            setPlaying(true);
          }}
          aria-label={`Play video: ${title}`}
          className="group absolute inset-0 size-full"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
            alt=""
            loading="lazy"
            className="absolute inset-0 size-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
          <span className="absolute inset-0 bg-brand/30 transition-colors group-hover:bg-brand/10" aria-hidden />
          <span className="absolute left-1/2 top-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-accent text-brand shadow-lg">
            <Play className="size-6 translate-x-0.5 fill-current" aria-hidden />
          </span>
        </button>
      )}
    </div>
  );
}
