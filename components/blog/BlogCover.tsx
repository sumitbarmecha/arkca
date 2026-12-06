import fs from "node:fs";
import path from "node:path";
import { CalendarClock, Layers, Ship, type LucideIcon } from "lucide-react";
import { CoverPhoto } from "@/components/blog/CoverPhoto";
import type { BlogIcon, BlogPost, BlogTone } from "@/lib/blog";
import { cn } from "@/lib/utils";

/** Use the file in /public when it exists, otherwise the live image URL. */
function coverSrc(image: string, remoteImage?: string) {
  if (image.startsWith("http")) return image;
  const file = path.join(process.cwd(), "public", image.replace(/^\//, ""));
  if (fs.existsSync(file)) return image;
  return remoteImage || image;
}

/** Illustrated cover used only when a post has no featured image. */

const icons: Record<BlogIcon, LucideIcon> = {
  calendar: CalendarClock,
  ship: Ship,
  layers: Layers,
};

const tones: Record<BlogTone, { bg: string; ink: string; chip: string }> = {
  peach: {
    bg: "linear-gradient(160deg,var(--c-peach-1) 0%,var(--c-peach-2) 100%)",
    ink: "text-peach-ink",
    chip: "bg-white/80 text-peach-ink",
  },
  sky: {
    bg: "linear-gradient(160deg,var(--c-sky-1) 0%,var(--c-sky-2) 100%)",
    ink: "text-sky-ink",
    chip: "bg-white/80 text-sky-ink",
  },
  mint: {
    bg: "linear-gradient(160deg,var(--c-mint-1) 0%,var(--c-mint-2) 100%)",
    ink: "text-mint-ink",
    chip: "bg-white/80 text-mint-ink",
  },
  lavender: {
    bg: "linear-gradient(160deg,var(--c-lav-1) 0%,var(--c-lav-2) 100%)",
    ink: "text-lav-ink",
    chip: "bg-white/80 text-lav-ink",
  },
};

export function BlogCover({
  post,
  className,
  priority = false,
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
}: {
  post: Pick<BlogPost, "category" | "tone" | "icon" | "cover" | "image" | "remoteImage" | "imageAlt">;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  if (post.image) {
    return (
      <div className={cn("relative isolate overflow-hidden bg-soft-2", className)}>
        <CoverPhoto
          image={coverSrc(post.image, post.remoteImage)}
          alt={post.imageAlt}
          priority={priority}
          sizes={sizes}
        />
      </div>
    );
  }

  const tone = tones[post.tone];
  const Icon = icons[post.icon];

  return (
    <div
      className={cn("relative isolate overflow-hidden", className)}
      style={{ background: tone.bg }}
      aria-hidden
    >
      {/* Soft rings */}
      <span className="absolute -right-16 -top-16 size-56 rounded-full border border-black/[0.06]" />
      <span className="absolute -right-6 -top-6 size-36 rounded-full border border-black/[0.06]" />
      <Icon
        className={cn("absolute right-5 top-5 size-14 opacity-25 sm:size-16", tone.ink)}
        strokeWidth={1.3}
      />

      <span
        className={cn(
          "absolute left-4 top-4 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] backdrop-blur",
          tone.chip,
        )}
      >
        {post.category}
      </span>

      <div className="absolute inset-x-4 bottom-4 grid max-w-md grid-cols-2 gap-2.5">
        {post.cover.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl bg-white/90 px-3 py-2.5 shadow-[0_8px_20px_-14px_color-mix(in_srgb,var(--color-primary)_45%,transparent)]"
          >
            <p className={cn("font-display text-[15px] font-bold leading-5 sm:text-base", tone.ink)}>
              {stat.value}
            </p>
            <p className="mt-0.5 text-[11px] leading-4 text-ink-4">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
