"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, ChevronLeft, ChevronRight } from "lucide-react";
import { CoverPhoto } from "@/components/blog/CoverPhoto";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { consultationHref } from "@/lib/navigation";
import { taskHref, type EprStream } from "@/lib/epr";
import type { LiveStream } from "@/lib/epr-live";
import { cn } from "@/lib/utils";

type Service = NonNullable<LiveStream["services"]>[number];

/**
 * "End-to-end support": a cream section with a horizontal carousel (3.5 cards per view on desktop).
 * Each card: title, one short line, an underlined link to the task page, and a small visual
 * (photo, keyword card, arc or chips) built from the service's keywords.
 */
const looks = ["photo", "mint", "dark", "sky", "lav"] as const;

const tone = {
  photo: "text-white",
  mint: "bg-mint-1 text-brand",
  dark: "bg-[#111418] text-white",
  sky: "bg-sky-1 text-brand",
  lav: "bg-lav-1 text-brand",
} as const;

function Visual({ look, s }: { look: (typeof looks)[number]; s: Service }) {
  const kw = (s.keywords ?? []).slice(0, 4);
  if (look === "dark") {
    return (
      <div className="relative mt-auto h-44 overflow-hidden">
        <svg viewBox="0 0 300 180" className="absolute inset-0 size-full" fill="none" aria-hidden>
          <path d="M-10 40 C 90 60, 150 170, 320 175" stroke="white" strokeWidth="1.5" />
          <circle cx="95" cy="112" r="6" fill="white" />
        </svg>
        <span className="absolute bottom-6 left-24 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-white/90">
          {kw[0]}
        </span>
      </div>
    );
  }
  if (look === "sky") {
    return (
      <div className="mt-auto flex flex-wrap gap-2 pt-8">
        {kw.map((k) => (
          <span key={k} className="rounded-md bg-white px-3 py-1.5 text-xs font-medium text-brand shadow-sm">
            {k}
          </span>
        ))}
      </div>
    );
  }
  // mint, lav: white keyword card bleeding off the bottom-right corner
  return (
    <div className="mt-auto pt-8">
      <div className="-mb-14 ml-6 rounded-xl bg-white p-4 pb-16 shadow-[0_10px_30px_-18px_rgba(0,0,0,0.3)]">
        <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-4">Covers</p>
        <ul className="mt-3 space-y-2">
          {kw.map((k) => (
            <li key={k} className="flex items-center gap-2 text-[13px] font-medium text-brand">
              <span className="grid size-4 place-items-center rounded-full bg-accent text-brand">
                <Check className="size-2.5" strokeWidth={3.5} aria-hidden />
              </span>
              {k}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function EndToEndSupport({
  stream,
  services,
  image,
}: {
  stream: EprStream;
  services: NonNullable<LiveStream["services"]>;
  image?: string;
}) {
  const track = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft <= 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 });
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const scrollBy = (dir: 1 | -1) => {
    const el = track.current;
    const card = el?.querySelector("li");
    if (!el || !card) return;
    el.scrollBy({ left: dir * (card.clientWidth + 16), behavior: "smooth" });
  };

  const arrow =
    "grid size-10 place-items-center rounded-md bg-black/[0.06] text-brand transition-colors hover:bg-brand hover:text-white disabled:pointer-events-none disabled:opacity-40";

  return (
    <section aria-labelledby="support-title" className="bg-[#f5f0e6] py-16 md:py-24">
      <Container>
        <Reveal>
          <div className="flex items-end justify-between gap-6">
            <h2
              id="support-title"
              className="font-display max-w-2xl text-balance text-[1.65rem] font-bold leading-[1.1] tracking-[-0.03em] text-brand sm:text-4xl lg:text-[2.5rem]"
            >
              {`ARKCA's support for EPR for ${stream.name}`}
            </h2>
            <div className="hidden shrink-0 gap-2 sm:flex">
              <button type="button" aria-label="Previous" disabled={edge.start} onClick={() => scrollBy(-1)} className={arrow}>
                <ChevronLeft className="size-5" aria-hidden />
              </button>
              <button type="button" aria-label="Next" disabled={edge.end} onClick={() => scrollBy(1)} className={arrow}>
                <ChevronRight className="size-5" aria-hidden />
              </button>
            </div>
          </div>
        </Reveal>
      </Container>

      <ul
        ref={track}
        onScroll={measure}
        className="mt-10 flex snap-x snap-mandatory items-stretch gap-4 overflow-x-auto scroll-smooth px-5 scroll-pl-5 [-ms-overflow-style:none] [scrollbar-width:none] sm:px-8 sm:scroll-pl-8 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:scroll-pl-[max(2rem,calc((100vw-80rem)/2+2rem))] [&::-webkit-scrollbar]:hidden"
      >
        {services.map((s, i) => {
          const look = looks[i % looks.length];
          const photo = look === "photo" && !!image;
          const l = look === "photo" && !image ? "mint" : look;
          return (
            <li
              key={s.key}
              className="flex w-[82%] shrink-0 snap-start sm:w-[20rem] lg:w-[calc((min(100vw,80rem)-4rem-3rem)/3.5)]"
            >
              <article
                className={cn(
                  "relative flex min-h-[30rem] w-full flex-col overflow-hidden rounded-lg p-6",
                  photo ? "bg-brand-night text-white" : tone[l],
                )}
              >
                {photo ? (
                  <>
                    <div className="absolute inset-0">
                      <CoverPhoto image={image} alt="" sizes="360px" />
                    </div>
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/20 to-black/10"
                    />
                  </>
                ) : null}

                <div className="relative flex flex-1 flex-col">
                  <h3 className="font-display text-[1.35rem] font-bold leading-snug tracking-[-0.01em]">
                    {s.title}
                  </h3>
                  {s.summary ? (
                    <p className={cn("mt-3 text-[15px] leading-6", l === "dark" || photo ? "text-white/85" : "text-ink-2")}>
                      {s.summary}
                    </p>
                  ) : null}
                  <Link
                    href={taskHref(stream, s.key)}
                    className={cn(
                      "group mt-4 inline-flex w-fit items-center gap-1.5 text-sm font-semibold no-underline",
                      l === "dark" || photo ? "!text-white" : "!text-brand",
                    )}
                  >
                    <span className="underline decoration-1 underline-offset-4">{s.ctaLabel}</span>
                    <ArrowUpRight
                      className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden
                    />
                  </Link>
                  {photo ? null : <Visual look={l} s={s} />}
                </div>
              </article>
            </li>
          );
        })}
        <li aria-hidden className="w-1 shrink-0" />
      </ul>

      <Container>
        <div className="mt-10 flex justify-center">
          <Link
            href={consultationHref}
            className="inline-flex h-12 items-center justify-center rounded-[4px] bg-accent px-7 text-sm font-semibold !text-brand no-underline transition-colors hover:bg-accent-soft"
          >
            Book a consultation
          </Link>
        </div>
      </Container>
    </section>
  );
}
