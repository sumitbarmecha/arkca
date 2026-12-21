"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, BadgeCheck, Briefcase, ChevronDown, Globe2, Recycle } from "lucide-react";
import { consultationHref, type MenuLink, type NavItem } from "@/lib/navigation";
import { MenuIcon, descFor } from "@/components/layout/menuMeta";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

/* Each menu borrows the colour of its card in the home Services section. */
const tones = {
  mint: { soft: "bg-mint-1", tile: "bg-mint-2", icon: "text-mint-ink", dot: "bg-mint-ink" },
  lavender: { soft: "bg-lav-1", tile: "bg-lav-2", icon: "text-lav-ink", dot: "bg-lav-ink" },
  sky: { soft: "bg-sky-1", tile: "bg-sky-2", icon: "text-sky-ink", dot: "bg-sky-ink" },
  peach: { soft: "bg-peach-1", tile: "bg-peach-2", icon: "text-peach-ink", dot: "bg-peach-ink" },
} as const;

type Tone = (typeof tones)[keyof typeof tones];

type MegaMenuProps = {
  item: NavItem;
  onNavigate: () => void;
  variant?: "desktop" | "mobile";
};

type LayoutProps = { item: NavItem; onNavigate: () => void; reduce: boolean };

const widths: Record<string, string> = {
  epr: "w-[min(1040px,calc(100vw-7.5rem))]",
  licences: "w-[min(1120px,calc(100vw-7.5rem))]",
  business: "w-[min(900px,calc(100vw-7.5rem))]",
  import: "w-[min(900px,calc(100vw-7.5rem))]",
};

export function MegaMenu({ item, onNavigate, variant = "desktop" }: MegaMenuProps) {
  const reduce = !!useReducedMotion();
  if (!item.groups?.length) return null;

  if (variant === "mobile") return <MobileMenu item={item} onNavigate={onNavigate} />;

  return (
    <motion.div
      className="overflow-hidden rounded-[1.25rem] border border-line bg-white shadow-[0_28px_70px_-20px_rgba(7,13,23,0.28),0_8px_20px_-8px_rgba(7,13,23,0.08)]"
      initial={reduce ? false : { opacity: 0, y: 10, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: reduce ? 0 : 0.22, ease }}
    >
      <div className={widths[item.id] ?? "w-[min(760px,calc(100vw-7.5rem))]"}>
        <GroupsLayout item={item} onNavigate={onNavigate} reduce={reduce} />
      </div>

      {/* Footer bar */}
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-line bg-soft px-7 py-3.5">
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          {item.explore?.map((link) => (
            <FooterLink key={link.href} href={link.href} onNavigate={onNavigate}>
              {link.label}
            </FooterLink>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Shared pieces                                                       */
/* ------------------------------------------------------------------ */

function FooterLink({
  href,
  onNavigate,
  children,
  muted,
}: {
  href: string;
  onNavigate: () => void;
  children: ReactNode;
  muted?: boolean;
}) {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      className={cn(
        "group inline-flex items-center gap-1.5 text-sm font-semibold no-underline transition-colors hover:text-brand-deep",
        muted ? "text-ink-3" : "text-brand",
      )}
    >
      {children}
      <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
    </Link>
  );
}

function Column({
  children,
  index,
  reduce,
  className,
}: {
  children: ReactNode;
  index: number;
  reduce: boolean;
  className?: string;
}) {
  return (
    <motion.section
      className={className}
      initial={reduce ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, delay: reduce ? 0 : 0.05 + index * 0.05, ease }}
    >
      {children}
    </motion.section>
  );
}

function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-5",
        className,
      )}
    >
      {children}
    </p>
  );
}

/** One link: icon tile, label, one-line description, arrow that slides in on hover. */
function MenuRow({
  link,
  tone,
  onNavigate,
  hover = "hover:bg-white",
  className,
}: {
  link: MenuLink;
  tone: Tone;
  onNavigate: () => void;
  hover?: string;
  className?: string;
}) {
  const text = descFor(link.href, link.hint);
  return (
    <Link
      href={link.href}
      onClick={onNavigate}
      className={cn(
        "group flex items-start gap-3 rounded-xl p-2.5 no-underline transition-colors duration-200",
        hover,
        className,
      )}
    >
      <span
        className={cn(
          "grid size-9 shrink-0 place-items-center rounded-[0.65rem] transition-transform duration-200 group-hover:scale-105",
          tone.tile,
          tone.icon,
        )}
      >
        <MenuIcon href={link.href} className="size-[18px]" strokeWidth={1.8} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-1.5 text-sm font-semibold leading-5 text-brand">
          {link.label}
          <ArrowRight className="size-3.5 -translate-x-1 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100" />
        </span>
        {text ? (
          <span className="mt-0.5 block text-[13px] leading-[1.15rem] text-ink-4">{text}</span>
        ) : null}
      </span>
    </Link>
  );
}

/* ------------------------------------------------------------------ */
/* One layout for all four menus: brand rail + one soft card per group  */
/* ------------------------------------------------------------------ */

const railMeta: Record<string, { icon: typeof Recycle; title: string; stat: string }> = {
  epr: { icon: Recycle, title: "A registration for every waste stream", stat: "EPR streams covered" },
  licences: { icon: BadgeCheck, title: "Licences for every product and market", stat: "licences and certificates" },
  business: { icon: Briefcase, title: "From incorporation to compliance", stat: "setup services" },
  import: { icon: Globe2, title: "Clear customs and trade filings", stat: "customs and trade services" },
};

const cardTones: Record<string, Tone[]> = {
  epr: [tones.mint, tones.sky, tones.peach, tones.lavender],
  licences: [tones.lavender, tones.lavender, tones.lavender],
  business: [tones.sky, tones.sky],
  import: [tones.peach, tones.peach],
};

const gridCols: Record<string, string> = {
  epr: "grid-cols-2",
  licences: "grid-cols-3",
  business: "grid-cols-2",
  import: "grid-cols-2",
};

const defaultGuidance = {
  title: "Not sure where to start?",
  text: "Tell us what you make, import or sell and we will map what applies.",
  href: consultationHref,
  linkLabel: "Book a consultation",
};

function GroupsLayout({ item, onNavigate, reduce }: LayoutProps) {
  const groups = item.groups ?? [];
  const meta = railMeta[item.id] ?? railMeta.epr;
  const Icon = meta.icon;
  const rowTones = cardTones[item.id] ?? cardTones.epr;
  const guidance = item.guidance ?? defaultGuidance;
  const count = groups
    .flatMap((g) => g.links)
    .filter((l) => item.id !== "epr" || l.href.startsWith("/service/epr/")).length;

  return (
    <div className="grid grid-cols-[16.5rem_minmax(0,1fr)]">
      <aside className="flex flex-col justify-between gap-8 bg-brand p-7 text-white">
        <div>
          <span className="grid size-11 place-items-center rounded-xl bg-white/10 text-accent">
            <Icon className="size-6" strokeWidth={1.7} />
          </span>
          <h2 className="font-display mt-5 text-[1.45rem] font-bold leading-tight tracking-[-0.02em]">
            {meta.title}
          </h2>
          <p className="mt-3 text-[13px] leading-5 text-white/65">{item.summary}</p>
        </div>

        <div>
          <p className="flex items-baseline gap-2">
            <span className="font-display text-5xl font-bold tracking-[-0.04em] text-accent">
              {count}
            </span>
            <span className="text-[13px] font-medium text-white/70">{meta.stat}</span>
          </p>

          <div className="mt-5 rounded-xl border border-white/12 bg-white/[0.06] p-4">
            <p className="text-sm font-semibold">{guidance.title}</p>
            <p className="mt-1 text-[12.5px] leading-5 text-white/60">{guidance.text}</p>
            <Link
              href={guidance.href}
              onClick={onNavigate}
              className="group mt-3 inline-flex items-center gap-1.5 text-[13px] font-semibold text-accent no-underline"
            >
              {guidance.linkLabel}
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </aside>

      <div className={cn("grid content-start gap-3 p-5", gridCols[item.id] ?? "grid-cols-2")}>
        {groups.map((group, index) => {
          const tone = rowTones[index % rowTones.length];
          return (
            <Column
              key={group.title}
              index={index}
              reduce={reduce}
              className={cn("min-w-0 rounded-2xl p-2.5", tone.soft)}
            >
              <div className="flex items-center justify-between gap-2 px-2.5 pb-1.5 pt-1.5">
                <h2 className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-2">
                  <span className={cn("size-1.5 shrink-0 rounded-full", tone.dot)} />
                  {group.title}
                </h2>
                <span className="rounded-full bg-white/70 px-2 py-0.5 text-[11px] font-semibold text-ink-2">
                  {group.links.length}
                </span>
              </div>
              <ul>
                {group.links.map((link) => (
                  <li key={link.href}>
                    <MenuRow link={link} tone={tone} onNavigate={onNavigate} />
                  </li>
                ))}
              </ul>
            </Column>
          );
        })}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Mobile accordion: plain labels only. EPR streams open an L3 list.    */
/* ------------------------------------------------------------------ */

/** EPR streams that have task pages. The value is the compliance URL segment (it differs per stream). */
const eprTaskStreams: Record<string, string> = {
  "plastic-waste": "compliance",
  "battery-waste": "compliance",
  "e-waste": "compliances",
  "tyre-waste": "compliances",
  "used-oil": "compliances",
};

function eprTasks(href: string): MenuLink[] | null {
  const m = href.match(/^\/service\/epr\/([^/]+)\/$/);
  const compliance = m && eprTaskStreams[m[1]];
  if (!m || !compliance) return null;
  const base = `/service/epr/${m[1]}`;
  return [
    { label: "Registration", href: `${base}/registration/` },
    { label: "Compliance", href: `${base}/${compliance}/` },
    { label: "Credit transfer", href: `${base}/credit-transfer/` },
    { label: "Legal issues", href: `${base}/legal-issues/` },
    { label: "Surrender", href: `${base}/surrender/` },
  ];
}

function MobileMenu({ item, onNavigate }: { item: NavItem; onNavigate: () => void }) {
  const [openStream, setOpenStream] = useState<string | null>(null);
  const rowClass = "block flex-1 rounded-lg py-2.5 text-[15px] font-medium leading-5 text-ink no-underline";

  return (
    <div className="space-y-4 pb-3 pl-1 pt-2">
      {item.groups?.map((group) => (
        <section key={group.title}>
          <Eyebrow>{group.title}</Eyebrow>
          <ul className="mt-1">
            {group.links.map((link) => {
              const tasks = eprTasks(link.href);
              const open = openStream === link.href;
              return (
                <li key={link.href}>
                  <div className="flex items-center">
                    <Link href={link.href} onClick={onNavigate} className={rowClass}>
                      {link.label}
                    </Link>
                    {tasks ? (
                      <button
                        type="button"
                        aria-expanded={open}
                        aria-controls={`m-${link.href}`}
                        onClick={() => setOpenStream(open ? null : link.href)}
                        className="grid size-10 shrink-0 place-items-center rounded-lg text-ink-3"
                      >
                        <span className="visually-hidden">
                          {open ? `Hide ${link.label} services` : `Show ${link.label} services`}
                        </span>
                        <ChevronDown className={cn("size-4 transition-transform", open && "rotate-180")} />
                      </button>
                    ) : null}
                  </div>
                  {tasks ? (
                    <ul
                      id={`m-${link.href}`}
                      hidden={!open}
                      className="mb-1 ml-1 border-l border-line-2 pl-3"
                    >
                      {tasks.map((task) => (
                        <li key={task.href}>
                          <Link
                            href={task.href}
                            onClick={onNavigate}
                            className="block py-2 text-sm text-ink-3 no-underline"
                          >
                            {task.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </section>
      ))}

      {item.explore?.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          onClick={onNavigate}
          className="flex items-center gap-1.5 text-sm font-semibold text-brand no-underline"
        >
          {link.label}
          <ArrowRight className="size-3.5" />
        </Link>
      ))}
    </div>
  );
}