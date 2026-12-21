import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { taskSchema } from "@/lib/schema";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { BlogCard } from "@/components/blog/BlogCard";
import { ArkSlider } from "@/components/ui/ArkSlider";
import { FaqBlock } from "@/components/home/FaqBlock";
import {
  Breadcrumb,
  Eyebrow,
  sectionHeading,
} from "@/components/service/HubPage";
import { TaskTiles, taskIcons } from "@/components/service/TaskNav";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { blogPosts } from "@/lib/blog";
import { taskHref, taskMeta, type EprStream, type TaskKey } from "@/lib/epr";
import { taskContent, taskFaqs } from "@/lib/epr-tasks";
import { liveTask } from "@/lib/epr-live";
import { consultationHref } from "@/lib/navigation";
import { cn } from "@/lib/utils";

/**
 * Template for every task page: /service/epr/{stream}/{registration|compliance|credit-transfer|
 * legal-issues|surrender}/. The same layout is reused so each page feels familiar, and the
 * stream name and the stream's own one-line description fill in the specifics.
 */
export function EprTaskPage({
  stream,
  task,
}: {
  stream: EprStream;
  task: TaskKey;
}) {
  const c = taskContent[task];
  const Icon = taskIcons[task];
  const index = taskMeta.findIndex((t) => t.key === task);
  const posts = blogPosts
    .filter((p) => stream.posts?.includes(p.slug))
    .slice(0, 3);
  const streamHref = `/service/epr/${stream.slug}/`;
  const live = liveTask(stream.slug, task);
  const title = live?.heading ?? `EPR for ${stream.name}: ${c.label}`;
  const showDocs = !live && task === "registration" && stream.documents?.length;
  const steps = live?.how ?? c.steps;
  const stepsTitle =
    live?.howTitle ?? `How ${c.label.toLowerCase()} works with ARKCA`;
  const prev = index > 0 ? taskMeta[index - 1] : undefined;
  const next = index < taskMeta.length - 1 ? taskMeta[index + 1] : undefined;

  return (
    <main id="content" className="bg-canvas">
      <JsonLd data={taskSchema(stream, task)} />
      {/* Hero */}0
      <section
        aria-labelledby="task-title"
        className="pb-10 pt-12 md:pb-14 md:pt-16"
      >
        <Container>
          <Breadcrumb
            trail={[
              { label: "Home", href: "/" },
              { label: "EPR", href: "/service/epr/" },
              { label: stream.name, href: streamHref },
              { label: c.label },
            ]}
          />

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
            <Reveal>
              <Eyebrow>{`${stream.name} · ${c.label}`}</Eyebrow>
              <h1
                id="task-title"
                className="font-display mt-5 text-balance text-[1.8rem] font-bold leading-[1.05] tracking-[-0.035em] text-brand sm:text-5xl lg:text-[3.25rem]"
              >
                {title}
              </h1>
              <p className="mt-3 font-display text-xl font-semibold tracking-[-0.01em] text-ink-3 md:text-2xl">
                {c.tagline}
              </p>
              <p className="mt-5 max-w-2xl text-base leading-7 text-ink-2 md:text-lg md:leading-8">
                {live?.intro ?? stream.tasks?.[task]}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href={consultationHref}
                  className="group inline-flex h-12 items-center justify-center gap-2 rounded-[4px] bg-brand px-7 text-[15px] font-semibold !text-white no-underline shadow-[0_10px_24px_-12px_color-mix(in_srgb,var(--color-primary)_60%,transparent)] transition-colors hover:bg-brand-deep"
                >
                  {c.cta}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="#how"
                  className="inline-flex h-12 items-center justify-center rounded-[4px] border border-line-2 bg-white px-7 text-[15px] font-semibold !text-brand no-underline transition-colors hover:bg-soft"
                >
                  How it works
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <div className="relative overflow-hidden rounded-[2rem] bg-brand p-6 text-white shadow-[0_40px_80px_-40px_color-mix(in_srgb,var(--color-primary)_60%,transparent)] sm:p-8">
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-8 -top-8 size-40 rounded-full bg-accent/25 blur-2xl"
                />
                <div className="relative flex items-center justify-between">
                  <span className="grid size-12 place-items-center rounded-xl bg-accent text-brand">
                    <Icon className="size-6" aria-hidden />
                  </span>
                  <span className="font-display text-sm font-bold tabular-nums text-white/50">
                    Step {index + 1} of {taskMeta.length}
                  </span>
                </div>
                <p className="font-display relative mt-6 text-2xl font-bold tracking-[-0.02em]">
                  Who this page is for
                </p>
                <ul className="relative mt-4 space-y-3">
                  {c.forWho.map((w) => (
                    <li
                      key={w}
                      className="flex items-start gap-3 text-[15px] leading-6 text-white/85"
                    >
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent text-brand">
                        <Check className="size-3" strokeWidth={3} />
                      </span>
                      {w}
                    </li>
                  ))}
                </ul>
                <dl className="relative mt-6 grid grid-cols-2 gap-4 border-t border-white/10 pt-5">
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white/45">
                      Regulator
                    </dt>
                    <dd className="mt-1 text-sm font-medium leading-5">
                      {stream.authority}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white/45">
                      Governed by
                    </dt>
                    <dd className="mt-1 text-sm font-medium leading-5">
                      {stream.rules}
                    </dd>
                  </div>
                </dl>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Task switcher */}
      <nav
        aria-label={`${stream.name} EPR steps`}
        className="sticky top-[var(--header-height)] z-30 border-y border-line bg-white/90 backdrop-blur"
      >
        <Container>
          <ul className="no-scrollbar -mx-1 flex gap-1 overflow-x-auto px-1 py-2.5">
            {taskMeta.map((t) => {
              const TIcon = taskIcons[t.key];
              const active = t.key === task;
              return (
                <li key={t.key} className="shrink-0">
                  <Link
                    href={taskHref(stream, t.key)}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold no-underline transition-all duration-200",
                      active
                        ? "bg-brand !text-white shadow-[0_8px_18px_-10px_color-mix(in_srgb,var(--color-primary)_70%,transparent)]"
                        : "text-ink-3 hover:bg-soft-2 hover:!text-brand",
                    )}
                  >
                    <TIcon className="size-4" aria-hidden />
                    {t.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </Container>
      </nav>

      {/* Live copy: lead-in (surrender) and "what / why" cards */}
      {live ? (
        <section aria-labelledby="why-title" className="py-16 md:py-24">
          <Container>
            {live.lead ? (
              <Reveal>
                <div className="mb-14 rounded-[2rem] border border-line-2 bg-white p-6 shadow-[0_14px_30px_-24px_color-mix(in_srgb,var(--color-primary)_35%,transparent)] sm:p-10">
                  <h2 className={sectionHeading}>{live.lead.title}</h2>
                  <p className="font-display mt-3 text-xl font-semibold text-ink-3">
                    {live.lead.sub}
                  </p>
                  <p className="mt-4 max-w-3xl text-[15px] leading-7 text-ink-3 md:text-base">
                    {live.lead.text}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {live.lead.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-3 text-[15px] leading-6 text-ink-2"
                      >
                        <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-mint-1 text-brand">
                          <Check className="size-3" strokeWidth={3} />
                        </span>
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ) : null}
            <Reveal>
              <header className="max-w-2xl">
                <Eyebrow>Overview</Eyebrow>
                <h2 id="why-title" className={sectionHeading}>
                  {live.whyTitle}
                </h2>
              </header>
            </Reveal>
            <ul
              className={cn(
                "mt-10 grid gap-4 sm:grid-cols-2",
                live.why.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4",
              )}
            >
              {live.why.map((w, i) => (
                <li key={w.title}>
                  <Reveal delay={(i % 4) * 0.04} className="h-full">
                    <div className="h-full rounded-2xl border border-line-2 bg-white p-6 shadow-[0_14px_30px_-24px_color-mix(in_srgb,var(--color-primary)_35%,transparent)]">
                      <span className="grid size-9 place-items-center rounded-lg bg-mint-1 text-brand">
                        <Check className="size-4" strokeWidth={3} />
                      </span>
                      <h3 className="font-display mt-4 text-lg font-bold tracking-[-0.01em] text-brand">
                        {w.title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-ink-3">
                        {w.text}
                      </p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}

      {/* What it covers */}
      {!live ? (
        <section aria-labelledby="covers-title" className="py-16 md:py-24">
          <Container>
            <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
              <Reveal>
                <Eyebrow>Scope</Eyebrow>
                <h2 id="covers-title" className={sectionHeading}>
                  {c.coversTitle}
                </h2>
                <p className="mt-4 max-w-md text-[15px] leading-7 text-ink-4 md:text-base">
                  {`How we handle ${c.label.toLowerCase()} for ${stream.name.toLowerCase()} EPR, from the first look at your case to the final record.`}
                </p>
              </Reveal>
              <ul className="grid gap-3 sm:grid-cols-2">
                {c.covers.map((item, i) => (
                  <li key={item}>
                    <Reveal delay={i * 0.04} className="h-full">
                      <div className="flex h-full items-start gap-4 rounded-2xl border border-line-2 bg-white p-5 shadow-[0_14px_30px_-24px_color-mix(in_srgb,var(--color-primary)_35%,transparent)]">
                        <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-mint-1 text-brand">
                          <Check className="size-4" strokeWidth={3} />
                        </span>
                        <p className="text-[15px] leading-6 text-ink-2">
                          {item}
                        </p>
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          </Container>
        </section>
      ) : null}

      {/* Process */}
      <section
        id="how"
        aria-labelledby="how-title"
        className="relative scroll-mt-32 overflow-hidden bg-brand-night py-16 text-white md:py-24"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -right-20 -top-20 size-80 rounded-full bg-accent/15 blur-3xl"
        />
        <Container className="relative">
          <Reveal>
            <header className="max-w-2xl">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/85">
                <span className="size-1.5 rounded-full bg-accent" />
                The process
              </p>
              <h2
                id="how-title"
                className="font-display mt-5 text-balance text-[1.65rem] font-bold leading-[1.1] tracking-[-0.03em] sm:text-4xl lg:text-[2.5rem]"
              >
                {stepsTitle}
              </h2>
            </header>
          </Reveal>
          <ol
            className={cn(
              "mt-10 grid gap-4 sm:grid-cols-2 md:mt-12",
              steps.length > 4 ? "lg:grid-cols-3" : "lg:grid-cols-4",
            )}
          >
            {steps.map((s, i) => (
              <li key={s.title}>
                <Reveal delay={i * 0.05} className="h-full">
                  <div className="relative h-full rounded-[1.5rem] border border-white/10 bg-white/[0.06] p-6">
                    <span className="font-display grid size-10 place-items-center rounded-xl bg-accent text-sm font-bold text-brand">
                      {i + 1}
                    </span>
                    <h3 className="font-display mt-5 text-lg font-bold tracking-[-0.01em]">
                      {s.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-white/70">
                      {s.text}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* How ARKCA helps (live copy) */}
      {live?.help ? (
        <section aria-labelledby="help-title" className="py-16 md:py-24">
          <Container>
            <Reveal>
              <header className="max-w-3xl">
                <Eyebrow>With ARKCA</Eyebrow>
                <h2 id="help-title" className={sectionHeading}>
                  {live.helpTitle}
                </h2>
                {live.helpIntro ? (
                  <p className="mt-4 text-[15px] leading-7 text-ink-4 md:text-base">
                    {live.helpIntro}
                  </p>
                ) : null}
              </header>
            </Reveal>
            <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {live.help.map((h, i) => (
                <li key={h.title}>
                  <Reveal delay={(i % 3) * 0.05} className="h-full">
                    <div className="h-full rounded-2xl border border-line-2 bg-white p-6 shadow-[0_14px_30px_-24px_color-mix(in_srgb,var(--color-primary)_35%,transparent)]">
                      <span className="font-display text-2xl font-bold tabular-nums text-brand/30">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="font-display mt-3 text-lg font-bold tracking-[-0.01em] text-brand">
                        {h.title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-ink-3">
                        {h.text}
                      </p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </Container>
        </section>
      ) : null}

      {/* Documents */}
      {showDocs ? (
        <section aria-labelledby="task-docs-title" className="py-16 md:py-24">
          <Container>
            <div className="grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16">
              <Reveal>
                <Eyebrow>Documents</Eyebrow>
                <h2 id="task-docs-title" className={sectionHeading}>
                  What you may need to prepare
                </h2>
                <p className="mt-4 text-[15px] leading-7 text-ink-4 md:text-base">
                  These are generally required. You get a checklist for your own
                  case before anything is filed.
                </p>
              </Reveal>
              <Reveal delay={0.05}>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {stream.documents!.map((d) => (
                    <li
                      key={d}
                      className="flex items-start gap-3 rounded-2xl border border-line-2 bg-white p-4 text-sm leading-6 text-ink-2"
                    >
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-mint-1 text-brand">
                        <Check className="size-3" strokeWidth={3} />
                      </span>
                      {d}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </Container>
        </section>
      ) : null}

      {/* Other steps */}
      <section
        aria-label="Other EPR steps"
        className="border-y border-line bg-white py-14 md:py-20"
      >
        <Container>
          <TaskTiles
            stream={stream}
            current={task}
            eyebrow="Keep going"
            title={`More ${stream.name.toLowerCase()} EPR services`}
          />
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-sm font-semibold">
            {prev ? (
              <Link
                href={taskHref(stream, prev.key)}
                className="inline-flex items-center gap-2 text-brand no-underline hover:underline"
              >
                <ArrowLeft className="size-4" aria-hidden />
                {prev.label}
              </Link>
            ) : (
              <Link
                href={streamHref}
                className="inline-flex items-center gap-2 text-brand no-underline hover:underline"
              >
                <ArrowLeft className="size-4" aria-hidden />
                {`${stream.name} overview`}
              </Link>
            )}
            {next ? (
              <Link
                href={taskHref(stream, next.key)}
                className="inline-flex items-center gap-2 text-brand no-underline hover:underline"
              >
                {next.label}
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            ) : null}
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <FaqBlock
        id="task-faq"
        title={`${c.label}: common questions`}
        intro={`Answers on ${c.label.toLowerCase()} for ${stream.name.toLowerCase()} EPR. Search, filter, or ask the team.`}
        items={taskFaqs(stream, task)}
      />

      {/* Related reading */}
      {posts.length > 0 ? (
        <section
          aria-labelledby="task-posts-title"
          className={cn(
            "overflow-x-clip bg-white py-16 md:py-24",
            posts.length < 2 && "lg:hidden",
          )}
        >
          <Container>
            <Reveal>
              <header className="max-w-2xl">
                <Eyebrow>Insights</Eyebrow>
                <h2 id="task-posts-title" className={sectionHeading}>
                  Related reading
                </h2>
              </header>
            </Reveal>
            <Reveal delay={0.05} className="mt-10 md:mt-12">
              <ArkSlider
                label="Related insights"
                tone="light"
                alwaysSlide
                desktopColumns={3}
              >
                {posts.map((p) => (
                  <BlogCard key={p.slug} post={p} />
                ))}
              </ArkSlider>
            </Reveal>
          </Container>
        </section>
      ) : null}
    </main>
  );
}
