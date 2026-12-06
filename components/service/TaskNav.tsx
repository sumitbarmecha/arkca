import Link from "next/link";
import {
  ArrowLeftRight,
  ArrowRight,
  ClipboardCheck,
  FileCheck2,
  LogOut,
  MessageCircle,
  Scale,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { taskHref, taskMeta, type EprStream, type TaskKey } from "@/lib/epr";
import { taskContent } from "@/lib/epr-tasks";
import { consultationHref } from "@/lib/navigation";
import { cn } from "@/lib/utils";

export const taskIcons: Record<TaskKey, LucideIcon> = {
  registration: FileCheck2,
  compliance: ClipboardCheck,
  "credit-transfer": ArrowLeftRight,
  "legal-issues": Scale,
  surrender: LogOut,
};

const tones = ["bg-mint-1", "bg-sky-1", "bg-lav-1", "bg-amber-1", "bg-peach-1"];

/** Hero panel: the five task pages as large, obvious links. */
export function TaskPanel({ stream }: { stream: EprStream }) {
  return (
    <div className="relative overflow-hidden rounded-[2rem] bg-brand p-3 text-white shadow-[0_40px_80px_-40px_color-mix(in_srgb,var(--color-primary)_60%,transparent)] sm:p-4">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-10 -top-10 size-48 rounded-full bg-accent/25 blur-3xl"
      />
      <div className="relative px-3 pb-3 pt-3 sm:px-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
          {stream.name} EPR
        </p>
        <p className="font-display mt-1 text-xl font-bold tracking-[-0.02em] sm:text-2xl">
          What do you need help with?
        </p>
      </div>
      <ul className="relative space-y-1.5">
        {taskMeta.map((t) => {
          const Icon = taskIcons[t.key];
          return (
            <li key={t.key}>
              <Link
                href={taskHref(stream, t.key)}
                className="group flex items-center gap-3.5 rounded-2xl bg-white/[0.07] p-3 !text-white no-underline ring-1 ring-white/10 transition-all duration-200 hover:bg-white hover:!text-brand hover:ring-white sm:p-3.5"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent text-brand">
                  <Icon className="size-5" aria-hidden />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="font-display block text-base font-bold leading-5 tracking-[-0.01em]">
                    {t.label}
                  </span>
                  <span className="mt-0.5 block truncate text-xs text-white/60 transition-colors group-hover:text-ink-4">
                    {taskContent[t.key].tagline}
                  </span>
                </span>
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white/10 transition-all group-hover:translate-x-0.5 group-hover:bg-brand group-hover:text-white">
                  <ArrowRight className="size-4" aria-hidden />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** Section of tiles: one per task page, plus a "not sure" tile. */
export function TaskTiles({
  stream,
  current,
  title,
  eyebrow,
}: {
  stream: EprStream;
  current?: TaskKey;
  title: string;
  eyebrow?: string;
}) {
  const items = taskMeta.filter((t) => t.key !== current);
  return (
    <div>
      <Reveal>
        <header className="max-w-2xl">
          {eyebrow ? (
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-4">{eyebrow}</p>
          ) : null}
          <h2 className="font-display mt-3 text-balance text-[1.75rem] font-bold leading-[1.1] tracking-[-0.03em] text-brand sm:text-4xl">
            {title}
          </h2>
        </header>
      </Reveal>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((t, i) => {
          const Icon = taskIcons[t.key];
          return (
            <li key={t.key}>
              <Reveal delay={i * 0.04} className="h-full">
                <Link
                  href={taskHref(stream, t.key)}
                  className={cn(
                    "group relative flex h-full flex-col rounded-[1.5rem] p-6 no-underline transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_28px_50px_-28px_color-mix(in_srgb,var(--color-primary)_55%,transparent)] sm:p-7",
                    tones[taskMeta.indexOf(t) % tones.length],
                  )}
                >
                  <div className="flex items-start justify-between">
                    <span className="grid size-12 place-items-center rounded-xl bg-white text-brand shadow-[0_8px_18px_-10px_color-mix(in_srgb,var(--color-primary)_40%,transparent)] transition-colors group-hover:bg-brand group-hover:text-accent">
                      <Icon className="size-[22px]" aria-hidden />
                    </span>
                    <span className="font-display text-sm font-bold tabular-nums text-brand/35">
                      {String(taskMeta.indexOf(t) + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="font-display mt-6 text-xl font-bold tracking-[-0.01em] text-brand">
                    {t.label}
                  </h3>
                  <p className="mt-2 flex-1 text-[15px] leading-7 text-ink-3">{stream.tasks?.[t.key]}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand">
                    <span className="border-b border-brand/30 transition-colors group-hover:border-brand">
                      Open {t.label.toLowerCase()}
                    </span>
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                  </span>
                </Link>
              </Reveal>
            </li>
          );
        })}
        <li>
          <Reveal delay={items.length * 0.04} className="h-full">
            <a
              href={consultationHref}
              className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[1.5rem] bg-brand-night p-6 text-white no-underline sm:p-7"
            >
              <span
                aria-hidden
                className="pointer-events-none absolute -right-8 -top-8 size-36 rounded-full bg-accent/20 blur-2xl"
              />
              <span className="relative grid size-12 place-items-center rounded-xl bg-accent text-brand">
                <MessageCircle className="size-[22px]" aria-hidden />
              </span>
              <span className="relative mt-6 block">
                <span className="font-display block text-xl font-bold tracking-[-0.01em]">Not sure which one?</span>
                <span className="mt-2 block text-[15px] leading-7 text-white/70">
                  Tell us where you are and we will point you to the right step.
                </span>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent">
                  Book a consultation
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </span>
              </span>
            </a>
          </Reveal>
        </li>
      </ul>
    </div>
  );
}
