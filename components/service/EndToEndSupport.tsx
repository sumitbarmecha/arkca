import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { taskIcons } from "@/components/service/TaskNav";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { taskHref, type EprStream } from "@/lib/epr";
import type { LiveStream } from "@/lib/epr-live";

/**
 * "End-to-end support" journey: a sticky intro on the left and a vertical timeline on the right,
 * one node per EPR service. Each node links to its task page.
 * (Version 2. To be reworked later; `summary` and `keywords` on each service are ready for that.)
 */
export function EndToEndSupport({ stream, services }: { stream: EprStream; services: NonNullable<LiveStream["services"]> }) {
  return (
    <section
      aria-labelledby="support-title"
      className="relative overflow-clip bg-brand-night py-16 text-white md:py-24"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-1/3 size-96 rounded-full bg-accent/10 blur-3xl"
      />
      <Container className="relative">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16">
          <Reveal>
            <div className="lg:sticky lg:top-[calc(var(--header-height)+2rem)]">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/85">
                <span className="size-1.5 rounded-full bg-accent" />
                End-to-end support
              </p>
              <h2
                id="support-title"
                className="font-display mt-5 text-balance text-[2rem] font-bold leading-[1.1] tracking-[-0.03em] sm:text-4xl lg:text-[2.5rem]"
              >
                {`ARKCA's support for EPR for ${stream.name}`}
              </h2>
              <p className="mt-4 max-w-md text-[15px] leading-7 text-white/70 md:text-base">
                One team across the whole journey: registration, compliance, credit transfer, legal issues and
                surrender.
              </p>
            </div>
          </Reveal>

          <ol className="relative space-y-4">
            <span
              aria-hidden
              className="absolute bottom-6 left-[1.4rem] top-6 w-px bg-gradient-to-b from-accent/60 via-white/15 to-transparent"
            />
            {services.map((s, i) => {
              const Icon = taskIcons[s.key];
              return (
                <li key={s.key} className="relative pl-16">
                  <span className="font-display absolute left-0 top-5 grid size-11 place-items-center rounded-full border border-accent/50 bg-brand-night text-sm font-bold text-accent">
                    {i + 1}
                  </span>
                  <Reveal delay={0.03}>
                    <article className="rounded-[1.25rem] border border-white/10 bg-white/[0.05] p-5 transition-colors hover:bg-white/[0.08] sm:p-6">
                      <div className="flex items-center gap-3">
                        <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-accent text-brand">
                          <Icon className="size-4" aria-hidden />
                        </span>
                        <h3 className="font-display text-lg font-bold leading-snug tracking-[-0.01em]">{s.title}</h3>
                      </div>

                      {s.intro ? <p className="mt-3 text-sm leading-6 text-white/75">{s.intro}</p> : null}

                      {s.list ? (
                        <div className="mt-4">
                          {s.listTitle ? (
                            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white/50">
                              {s.listTitle.replace(/:$/, "")}
                            </p>
                          ) : null}
                          <ul className="mt-2 grid gap-x-5 gap-y-1.5 sm:grid-cols-2">
                            {s.list.map((item) => (
                              <li key={item} className="flex items-start gap-2 text-sm leading-5 text-white/85">
                                <Check className="mt-0.5 size-3.5 shrink-0 text-accent" strokeWidth={3} aria-hidden />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : null}

                      {s.outro?.map((p) => (
                        <p key={p} className="mt-3 border-l-2 border-accent/50 pl-3 text-[13px] leading-5 text-white/65">
                          {p}
                        </p>
                      ))}

                      <Link
                        href={taskHref(stream, s.key)}
                        className="group mt-4 inline-flex items-center gap-1.5 text-sm font-semibold !text-accent no-underline"
                      >
                        <span className="border-b border-accent/40 group-hover:border-accent">{s.ctaLabel}</span>
                        <ArrowUpRight
                          className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          aria-hidden
                        />
                      </Link>
                    </article>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </Container>
    </section>
  );
}

