"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export type TocEntry = {
  id: string;
  text: string;
  /** 1 = article title (h1), 2 = section (h2), 3 = sub-section (h3) */
  level: 1 | 2 | 3;
};

const indent = { 1: "pl-3", 2: "pl-6", 3: "pl-9" } as const;

/** Table of contents with h1 / h2 / h3 hierarchy and a scroll-spy active state. */
export function ArticleToc({ entries }: { entries: TocEntry[] }) {
  const [active, setActive] = useState(entries[0]?.id ?? "");
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const offset = 140; // header + breathing room
      let current = entries[0]?.id ?? "";
      for (const entry of entries) {
        const el = document.getElementById(entry.id);
        if (el && el.getBoundingClientRect().top - offset <= 0) current = entry.id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [entries]);

  // Keep the active entry visible inside the TOC's own scroll area (never scrolls the page).
  useEffect(() => {
    const list = listRef.current;
    const scroller = list?.parentElement;
    const link = list?.querySelector<HTMLElement>(`[data-toc="${CSS.escape(active)}"]`);
    if (!scroller || !link) return;
    const top = link.offsetTop;
    const bottom = top + link.offsetHeight;
    if (top < scroller.scrollTop) scroller.scrollTop = top - 8;
    else if (bottom > scroller.scrollTop + scroller.clientHeight)
      scroller.scrollTop = bottom - scroller.clientHeight + 8;
  }, [active]);

  let sectionNumber = 0;

  return (
    <nav aria-label="Article table of contents" className="thin-scroll mt-3 max-h-[min(40vh,22rem)] overflow-y-auto overscroll-contain pr-2">
      <ol ref={listRef} className="relative space-y-px border-l border-line">
        {entries.map((entry) => {
          const isActive = entry.id === active;
          const label = entry.level === 2 ? String(++sectionNumber).padStart(2, "0") : null;
          return (
            <li key={entry.id}>
              <a
                href={`#${entry.id}`}
                data-toc={entry.id}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "-ml-px flex items-start gap-2 border-l-2 py-1.5 pr-2 leading-5 no-underline transition-colors duration-150",
                  indent[entry.level],
                  isActive
                    ? "border-brand text-brand"
                    : "border-transparent text-ink-4 hover:border-line-2 hover:text-brand",
                  entry.level === 1 && "text-[0.8125rem] font-bold",
                  entry.level === 2 && "text-[0.8125rem] font-medium",
                  entry.level === 3 && "text-[0.75rem]",
                  isActive && entry.level !== 1 && "font-semibold",
                )}
              >
                {label ? (
                  <span
                    className={cn(
                      "mt-px w-4 shrink-0 text-[10px] font-bold tabular-nums",
                      isActive ? "text-brand" : "text-ink-5",
                    )}
                  >
                    {label}
                  </span>
                ) : null}
                <span>{entry.text}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
