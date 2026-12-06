import Link from "next/link";
import { ArrowRight, Target } from "lucide-react";
import { BrandCollage } from "@/components/about/BrandCollage";
import { ValueCard } from "@/components/about/ValueCard";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { aboutMission, aboutStory, aboutValues } from "@/lib/about";
import { aboutStats } from "@/lib/about-facts";
import { consultationHref } from "@/lib/navigation";

/** Home teaser. The full story, vision, offices and founders live on /about-arkca/. */
export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="overflow-x-clip border-t border-line bg-white py-16 md:py-24"
    >
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16 xl:gap-24">
          <Reveal className="order-2 lg:order-1">
            <BrandCollage />
          </Reveal>

          <Reveal delay={0.06} className="order-1 lg:order-2">
            <p className="inline-flex items-center gap-2 rounded-full border border-line-2 bg-white px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-3">
              <span className="size-1.5 rounded-full bg-accent shadow-[0_0_0_4px_color-mix(in_srgb,var(--brand-accent)_25%,transparent)]" />
              About ARKCA
            </p>
            <h2
              id="about-title"
              className="font-display mt-5 text-balance text-[2rem] font-bold leading-[1.1] tracking-[-0.03em] text-brand sm:text-4xl lg:text-[2.75rem]"
            >
              Compliance should drive growth, not just satisfy the law
            </h2>
            <p className="mt-5 text-base leading-7 text-ink-2">{aboutStory.lead}</p>
            <p className="mt-4 text-[15px] leading-7 text-ink-4">{aboutStory.paragraphs[0]}</p>

            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-6 border-y border-line py-6 sm:grid-cols-4">
              {aboutStats.map((s) => (
                <div key={s.label} className="flex flex-col">
                  <dt className="order-2 mt-1 text-xs leading-4 text-ink-4">{s.label}</dt>
                  <dd className="font-display text-3xl font-bold leading-none tracking-[-0.03em] text-brand">
                    {s.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/about-arkca/"
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brand px-6 text-sm font-semibold !text-white no-underline shadow-[0_10px_24px_-12px_color-mix(in_srgb,var(--color-primary)_60%,transparent)] transition-colors hover:bg-brand-deep"
              >
                Read our story
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href={consultationHref}
                className="inline-flex h-12 items-center justify-center rounded-full border border-line-2 bg-white px-6 text-sm font-semibold !text-brand no-underline transition-colors hover:bg-soft"
              >
                Book a consultation
              </Link>
            </div>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {aboutValues.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.05} className="h-full">
              <ValueCard {...v} className="h-full" />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-4">
          <article className="relative flex flex-col gap-5 overflow-hidden rounded-[1.5rem] bg-brand p-6 text-white sm:flex-row sm:items-center sm:gap-8 sm:p-8">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-10 -top-10 size-44 rounded-full bg-accent/20 blur-2xl"
            />
            <span className="relative grid size-12 shrink-0 place-items-center rounded-xl bg-accent text-brand">
              <Target className="size-5" aria-hidden />
            </span>
            <div className="relative">
              <h3 className="font-display text-xl font-bold tracking-[-0.01em]">{aboutMission.title}</h3>
              <p className="mt-2 max-w-3xl text-[15px] leading-7 text-white/75">{aboutMission.text}</p>
            </div>
          </article>
        </Reveal>
      </Container>
    </section>
  );
}
