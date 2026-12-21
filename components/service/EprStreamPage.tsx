import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { streamSchema } from "@/lib/schema";
import { ArrowRight, Check } from "lucide-react";
import { BlogCard } from "@/components/blog/BlogCard";
import { ArkSlider } from "@/components/ui/ArkSlider";
import { CoverPhoto } from "@/components/blog/CoverPhoto";
import { EndToEndSupport } from "@/components/service/EndToEndSupport";
import { FaqBlock } from "@/components/home/FaqBlock";
import { MenuIcon } from "@/components/layout/menuMeta";
import {
  Breadcrumb,
  Eyebrow,
  sectionHeading,
} from "@/components/service/HubPage";
import { TaskPanel, TaskTiles } from "@/components/service/TaskNav";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { blogPosts } from "@/lib/blog";
import { eprStreams, taskHref, type EprStream } from "@/lib/epr";
import { liveStreams } from "@/lib/epr-live";
import { getHub } from "@/lib/hubs";
import { consultationHref } from "@/lib/navigation";
import { streamFaqs } from "@/lib/service-faqs";
import { cn } from "@/lib/utils";

const typeTones = [
  "bg-mint-1",
  "bg-sky-1",
  "bg-lav-1",
  "bg-amber-1",
  "bg-peach-1",
];

export function EprStreamPage({ stream }: { stream: EprStream }) {
  const hub = getHub("epr");
  const live = liveStreams[stream.slug];
  const posts = blogPosts.filter((p) => stream.posts?.includes(p.slug));
  const others = eprStreams.filter((s) => s.slug !== stream.slug);
  const streamHref = `/service/epr/${stream.slug}/`;

  return (
    <main id="content" className="bg-canvas">
      <JsonLd data={streamSchema(stream)} />
      {/* Hero */}
      <section aria-labelledby="stream-title" className="py-12 md:py-20">
        <Container>
          <Breadcrumb
            trail={[
              { label: "Home", href: "/" },
              { label: "Services", href: "/service/" },
              { label: "EPR", href: "/service/epr/" },
              { label: stream.name },
            ]}
          />

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-16">
            <Reveal>
              <Eyebrow>{`EPR Â· ${stream.name}`}</Eyebrow>
              <h1
                id="stream-title"
                className="font-display mt-5 text-balance text-[1.8rem] font-bold leading-[1.05] tracking-[-0.035em] text-brand sm:text-5xl lg:text-[3.25rem]"
              >
                {stream.h1}
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-7 text-ink-2 md:text-lg md:leading-8">
                {stream.lead}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href={consultationHref}
                  className="group inline-flex h-12 items-center justify-center gap-2 rounded-[4px] bg-brand px-7 text-[15px] font-semibold !text-white no-underline shadow-[0_10px_24px_-12px_color-mix(in_srgb,var(--color-primary)_60%,transparent)] transition-colors hover:bg-brand-deep"
                >
                  Book a consultation
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="#overview"
                  className="inline-flex h-12 items-center justify-center rounded-[4px] border border-line-2 bg-white px-7 text-[15px] font-semibold !text-brand no-underline transition-colors hover:bg-soft"
                >
                  What it involves
                </Link>
              </div>
              {stream.tasks ? (
                <dl className="mt-8 grid gap-x-6 gap-y-4 border-t border-line-2 pt-6 sm:grid-cols-3">
                  {[
                    ["Applies to", stream.appliesTo],
                    ["Governed by", stream.rules],
                    ["Regulator", stream.authority],
                  ].map(([k, v]) => (
                    <div key={k}>
                      <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-5">
                        {k}
                      </dt>
                      <dd className="mt-1 text-sm font-medium leading-5 text-ink-2">
                        {v}
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : null}
            </Reveal>

            {stream.tasks ? (
              <Reveal delay={0.06}>
                <TaskPanel stream={stream} />
              </Reveal>
            ) : (
              <Reveal delay={0.06}>
                <div className="relative overflow-hidden rounded-[2rem] bg-brand p-6 text-white shadow-[0_40px_80px_-40px_color-mix(in_srgb,var(--color-primary)_60%,transparent)] sm:p-8">
                  <div
                    aria-hidden
                    className="pointer-events-none absolute -right-8 -top-8 size-40 rounded-full bg-accent/25 blur-2xl"
                  />
                  <div className="relative flex items-center gap-3">
                    <span className="grid size-11 place-items-center rounded-xl bg-accent text-brand">
                      <MenuIcon href={streamHref} className="size-5" />
                    </span>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
                      At a glance
                    </p>
                  </div>
                  <dl className="relative mt-6 divide-y divide-white/10 border-y border-white/10">
                    {[
                      ["Who it applies to", stream.appliesTo],
                      ["Governed by", stream.rules],
                      ["Regulator", stream.authority],
                    ].map(([k, v]) => (
                      <div key={k} className="py-4">
                        <dt className="text-xs font-medium uppercase tracking-[0.1em] text-white/50">
                          {k}
                        </dt>
                        <dd className="mt-1 text-[15px] font-medium leading-6">
                          {v}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </Reveal>
            )}
          </div>
        </Container>
      </section>

      {/* Task pages */}
      {stream.tasks ? (
        <section
          id="services"
          aria-label={`${stream.name} EPR services`}
          className="border-y border-line bg-white py-14 md:py-20"
        >
          <Container>
            <TaskTiles
              stream={stream}
              eyebrow="How we help"
              title={`Every step of ${stream.name.toLowerCase()} EPR, covered`}
            />
          </Container>
        </section>
      ) : null}

      {/* What is EPR (live copy) */}
      {live ? (
        <section aria-labelledby="epr-basics-title" className="py-14 md:py-20">
          <Container>
            <div
              className={cn(
                "grid items-center gap-10",
                live.image && "lg:grid-cols-2 lg:gap-16",
              )}
            >
              <Reveal>
                <div className="max-w-3xl">
                  <Eyebrow>Understanding EPR</Eyebrow>
                  <h2 id="epr-basics-title" className={sectionHeading}>
                    {live.whatIsEpr.heading}
                  </h2>
                  <div className="mt-6 space-y-4 text-base leading-8 text-ink-3">
                    {live.whatIsEpr.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                  {live.whatIsEpr.list ? (
                    <>
                      {live.whatIsEpr.listTitle ? (
                        <p className="mt-6 text-sm font-semibold text-ink-2">
                          {live.whatIsEpr.listTitle}
                        </p>
                      ) : null}
                      <ul className="mt-3 space-y-2">
                        {live.whatIsEpr.list.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-3 text-[15px] leading-6 text-ink-2"
                          >
                            <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-mint-1 text-brand">
                              <Check className="size-3" strokeWidth={3} />
                            </span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </>
                  ) : null}
                </div>
              </Reveal>
              {live.image ? (
                <Reveal delay={0.06}>
                  <div className="relative aspect-video overflow-hidden rounded-[1.75rem] border border-line-2 bg-soft shadow-[0_30px_60px_-36px_color-mix(in_srgb,var(--color-primary)_55%,transparent)]">
                    <CoverPhoto
                      image={live.image.src}
                      alt={live.image.alt}
                      sizes="(min-width: 1024px) 560px, 100vw"
                    />
                  </div>
                </Reveal>
              ) : null}
            </div>
          </Container>
        </section>
      ) : null}

      {/* Overview */}
      <section
        id="overview"
        aria-labelledby="overview-title"
        className="border-t border-line bg-white py-16 md:py-24"
      >
        <Container>
          <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-16">
            <Reveal>
              <Eyebrow>What it is</Eyebrow>
              <h2 id="overview-title" className={sectionHeading}>
                {stream.whatIs.heading}
              </h2>
              <div className="mt-6 space-y-4 text-base leading-8 text-ink-3">
                {stream.whatIs.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.06}>
              <div className="rounded-[2rem] bg-canvas p-6 sm:p-8">
                <h3 className="font-display text-xl font-bold tracking-[-0.01em] text-brand">
                  {live?.obligationsTitle ?? stream.whatIs.obligationsTitle}
                </h3>
                <ul className="mt-5 space-y-3.5">
                  {(
                    live?.obligations ??
                    stream.whatIs.obligations.map((o) => ({
                      label: "",
                      text: o,
                    }))
                  ).map((o) => (
                    <li
                      key={o.label + o.text}
                      className="flex items-start gap-3 text-[15px] leading-6 text-ink-2"
                    >
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand text-accent">
                        <Check className="size-3" strokeWidth={3} />
                      </span>
                      <span>
                        {o.label ? (
                          <strong className="font-semibold text-brand">
                            {o.label}:{" "}
                          </strong>
                        ) : null}
                        {o.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Types */}
      {stream.types ? (
        <section aria-labelledby="types-title" className="py-16 md:py-24">
          <Container>
            <Reveal>
              <header className="max-w-2xl">
                <Eyebrow>Categories</Eyebrow>
                <h2 id="types-title" className={sectionHeading}>
                  {stream.typesTitle}
                </h2>
                <p className="mt-4 text-[15px] leading-7 text-ink-4 md:text-base">
                  Which category applies to you decides your registration and
                  your targets.
                </p>
              </header>
            </Reveal>
            <ul
              className={cn(
                "mt-10 grid gap-4 sm:grid-cols-2 md:mt-12",
                stream.types.length >= 4
                  ? "xl:grid-cols-4"
                  : stream.types.length === 3
                    ? "lg:grid-cols-3"
                    : "",
              )}
            >
              {stream.types.map((t, i) => (
                <li key={t.name}>
                  <Reveal delay={i * 0.03} className="h-full">
                    <article
                      className={cn(
                        "flex h-full flex-col rounded-[1.5rem] p-6",
                        typeTones[i % typeTones.length],
                      )}
                    >
                      <span className="font-display grid size-9 place-items-center rounded-lg bg-white text-sm font-bold text-brand shadow-[0_6px_14px_-8px_color-mix(in_srgb,var(--color-primary)_35%,transparent)]">
                        {i + 1}
                      </span>
                      <h3 className="font-display mt-4 text-lg font-bold leading-snug tracking-[-0.01em] text-brand">
                        {t.name}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-ink-3">
                        {t.text}
                      </p>
                    </article>
                  </Reveal>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}

      {/* How ARKCA helps (replaced by the support timeline when live copy exists) */}
      {hub && !live ? (
        <section
          aria-labelledby="process-title"
          className="relative overflow-hidden bg-brand-night py-16 text-white md:py-24"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -right-20 -top-20 size-80 rounded-full bg-accent/15 blur-3xl"
          />
          <Container className="relative">
            <Reveal>
              <header className="max-w-2xl">
                <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/85">
                  <span className="size-1.5 rounded-full bg-accent shadow-[0_0_0_4px_color-mix(in_srgb,var(--brand-accent)_20%,transparent)]" />
                  The ARKCA way
                </p>
                <h2
                  id="process-title"
                  className="font-display mt-5 text-balance text-[1.65rem] font-bold leading-[1.1] tracking-[-0.03em] sm:text-4xl lg:text-[2.5rem]"
                >
                  One team from first call to final filing
                </h2>
              </header>
            </Reveal>
            <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 md:mt-12">
              {hub.steps.map((s, i) => (
                <li key={s.title}>
                  <Reveal delay={i * 0.04} className="h-full">
                    <div className="h-full rounded-[1.5rem] border border-white/10 bg-white/[0.06] p-6">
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
      ) : null}

      {/* Why it is needed (live copy, streams without task pages) */}
      {live?.why ? (
        <section
          aria-labelledby="why-title"
          className="border-t border-line bg-white py-16 md:py-24"
        >
          <Container>
            <Reveal>
              <header className="max-w-2xl">
                <Eyebrow>Why it matters</Eyebrow>
                <h2 id="why-title" className={sectionHeading}>
                  {live.whyTitle}
                </h2>
              </header>
            </Reveal>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {live.why.map((w, i) => (
                <li key={w.title}>
                  <Reveal delay={(i % 4) * 0.04} className="h-full">
                    <div className="h-full rounded-2xl border border-line-2 bg-canvas p-6">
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
      {/* End-to-end support (live copy) */}
      {live?.services ? (
        <EndToEndSupport
          stream={stream}
          services={live.services}
          image={live.image?.src}
        />
      ) : null}

      {/* FAQ */}
      <FaqBlock
        id="stream-faq"
        title={`${stream.name} EPR: common questions`}
        intro={`Search or filter the answers about ${stream.name.toLowerCase()} EPR, or talk to the team.`}
        items={streamFaqs(stream)}
      />

      {/* Related reading */}
      {posts.length > 0 ? (
        <section
          aria-labelledby="stream-posts-title"
          className={cn(
            "overflow-x-clip bg-white py-16 md:py-24",
            posts.length < 2 && "lg:hidden",
          )}
        >
          <Container>
            <Reveal>
              <header className="max-w-2xl">
                <Eyebrow>Insights</Eyebrow>
                <h2 id="stream-posts-title" className={sectionHeading}>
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

      {/* Other streams */}
      <section aria-labelledby="other-streams-title" className="py-16 md:py-20">
        <Container>
          <Reveal>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <h2
                id="other-streams-title"
                className="font-display text-2xl font-bold tracking-[-0.02em] text-brand"
              >
                Other EPR streams
              </h2>
              <Link
                href="/service/epr/"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand no-underline hover:underline"
              >
                All EPR services
                <ArrowRight className="size-4" />
              </Link>
            </div>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/service/epr/${s.slug}/`}
                    className="group flex items-center gap-3 rounded-2xl border border-line-2 bg-white p-4 no-underline transition-all hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-24px_color-mix(in_srgb,var(--color-primary)_40%,transparent)]"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-canvas text-brand transition-colors group-hover:bg-brand group-hover:text-accent">
                      <MenuIcon
                        href={`/service/epr/${s.slug}/`}
                        className="size-5"
                      />
                    </span>
                    <span className="flex-1 text-[15px] font-semibold text-brand">
                      {s.name}
                    </span>
                    <ArrowRight className="size-4 text-ink-5 transition-transform group-hover:translate-x-1 group-hover:text-brand" />
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>
    </main>
  );
}
