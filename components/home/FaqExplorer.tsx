"use client";

import { useId, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Plus, Search, SearchX } from "lucide-react";
import { cn } from "@/lib/utils";

export type FaqEntry = {
  question: string;
  answer: string;
  /** Optional bullet list shown under the answer. */
  list?: string[];
  topic?: string;
  link?: { label: string; href: string };
};

/**
 * Interactive FAQ: topic filter, live search and an animated accordion.
 * One item is open at a time; the first starts open so the list never looks empty.
 */
export function FaqExplorer({ items }: { items: FaqEntry[] }) {
  const baseId = useId();
  const topics = useMemo(
    () => ["All", ...Array.from(new Set(items.map((i) => i.topic ?? "General")))],
    [items],
  );
  const [topic, setTopic] = useState("All");
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<string | null>(items[0]?.question ?? null);

  const q = query.trim().toLowerCase();
  const visible = items.filter(
    (i) =>
      (topic === "All" || (i.topic ?? "General") === topic) &&
      (!q || i.question.toLowerCase().includes(q) || i.answer.toLowerCase().includes(q)),
  );

  return (
    <div>
      {/* Controls */}
      <div className="flex flex-col gap-4">
        <label className="relative block">
          <span className="sr-only">Search the questions</span>
          <Search
            className="pointer-events-none absolute left-4 top-1/2 size-[18px] -translate-y-1/2 text-ink-5"
            aria-hidden
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search, e.g. documents, timeline, EPR"
            className="h-11 w-full rounded-full border border-line-2 bg-white pl-11 pr-4 text-[15px] text-ink outline-none transition-shadow placeholder:text-ink-5 focus:border-brand focus:shadow-[0_0_0_4px_color-mix(in_srgb,var(--color-primary)_10%,transparent)]"
          />
        </label>

        {topics.length > 2 ? (
        <div role="group" aria-label="Filter questions by topic" className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
          {topics.map((t) => {
            const count = t === "All" ? items.length : items.filter((i) => (i.topic ?? "General") === t).length;
            const active = t === topic;
            return (
              <button
                key={t}
                type="button"
                aria-pressed={active}
                onClick={() => setTopic(t)}
                className={cn(
                  "shrink-0 rounded-full border px-3.5 py-1.5 text-[13px] font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
                  active
                    ? "border-brand bg-brand text-white shadow-[0_8px_18px_-10px_color-mix(in_srgb,var(--color-primary)_70%,transparent)]"
                    : "border-line-2 bg-white text-brand hover:-translate-y-px hover:border-brand",
                )}
              >
                {t}
                <span className={cn("ml-2 text-xs", active ? "text-white/60" : "text-ink-5")}>{count}</span>
              </button>
            );
          })}
        </div>
        ) : null}
      </div>

      {/* List */}
      <ul className="mt-4 space-y-2" aria-live="polite">
        {visible.map((item, i) => {
          const isOpen = open === item.question;
          const panelId = `${baseId}-p-${i}`;
          const buttonId = `${baseId}-b-${i}`;
          return (
            <li
              key={item.question}
              className={cn(
                "group/faq relative overflow-hidden rounded-xl border bg-white transition-all duration-300",
                isOpen
                  ? "border-brand/30 shadow-[0_22px_44px_-28px_color-mix(in_srgb,var(--color-primary)_55%,transparent)]"
                  : "border-line hover:-translate-y-px hover:border-line-2",
              )}
            >
              {/* accent rail */}
              <span
                aria-hidden
                className={cn(
                  "absolute inset-y-0 left-0 w-1 origin-top bg-brand transition-transform duration-300",
                  isOpen ? "scale-y-100" : "scale-y-0",
                )}
              />
              <h3>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(isOpen ? null : item.question)}
                  className="flex w-full items-center gap-3 px-4 py-3 text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand sm:gap-4 sm:px-5"
                >
                  <span
                    aria-hidden
                    className={cn(
                      "font-display w-6 shrink-0 text-xs font-bold tabular-nums transition-colors duration-200",
                      isOpen ? "text-brand" : "text-ink-5",
                    )}
                  >
                    {String(items.indexOf(item) + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display min-w-0 flex-1 text-[15px] font-semibold leading-snug tracking-[-0.01em] text-brand">
                    {item.question}
                  </span>
                  <span
                    aria-hidden
                    className={cn(
                      "grid size-7 shrink-0 place-items-center rounded-full border transition-all duration-300",
                      isOpen
                        ? "rotate-45 border-brand bg-brand text-white"
                        : "border-line-2 text-brand group-hover/faq:border-brand",
                    )}
                  >
                    <Plus className="size-3.5" />
                  </span>
                </button>
              </h3>

              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className={cn(
                  "grid transition-[grid-template-rows] duration-300 ease-out",
                  isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                )}
              >
                <div className={cn("overflow-hidden", !isOpen && "invisible")}>
                  <div className="px-4 pb-4 sm:pl-[3.25rem] sm:pr-5">
                    <p className="max-w-2xl text-sm leading-6 text-ink-3">{item.answer}</p>
                    {item.list ? (
                      <ul className="mt-2.5 grid max-w-2xl gap-x-6 gap-y-1 text-sm leading-6 text-ink-3 sm:grid-cols-2">
                        {item.list.map((d) => (
                          <li key={d} className="flex items-start gap-2">
                            <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-brand" />
                            {d}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                    {item.link ? (
                      <Link
                        href={item.link.href}
                        className="group/link mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand no-underline"
                      >
                        <span className="border-b border-brand/30 transition-colors group-hover/link:border-brand">
                          {item.link.label}
                        </span>
                        <ArrowRight
                          className="size-3.5 transition-transform duration-200 group-hover/link:translate-x-1"
                          aria-hidden
                        />
                      </Link>
                    ) : null}
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      {visible.length === 0 ? (
        <div className="mt-6 flex flex-col items-center rounded-2xl border border-dashed border-line-2 bg-white px-6 py-12 text-center">
          <span className="grid size-12 place-items-center rounded-full bg-soft-2 text-ink-4">
            <SearchX className="size-5" aria-hidden />
          </span>
          <p className="font-display mt-4 text-lg font-bold text-brand">No match for &ldquo;{query}&rdquo;</p>
          <p className="mt-1 text-sm text-ink-4">Try a shorter word, or ask the team directly.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setTopic("All");
            }}
            className="mt-4 rounded-full border border-line-2 px-4 py-2 text-sm font-semibold text-brand transition-colors hover:border-brand"
          >
            Clear filters
          </button>
        </div>
      ) : null}
    </div>
  );
}

