import { existsSync } from "node:fs";
import path from "node:path";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { licenceSchema } from "@/lib/schema";
import { ArrowRight, BadgeCheck } from "lucide-react";
import { CoverPhoto } from "@/components/blog/CoverPhoto";
import { FaqSimple } from "@/components/home/FaqSimple";
import { Breadcrumb, Eyebrow, sectionHeading } from "@/components/service/HubPage";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { groupInfo, licenceFaqs, type LicenceService } from "@/lib/licences";
import { consultationHref } from "@/lib/navigation";

/** Template for every licence / certification service page. Data lives in lib/licences.ts. */
export function LicencePage({ service: s }: { service: LicenceService }) {
  /** Photos are optional: add public/images/licences/<slug>.jpg and it shows up. */
  const group = groupInfo(s.group);
  const hasPhoto = existsSync(path.join(process.cwd(), "public", s.image.src));
  return (
    <main id="content" className="bg-canvas">
      <JsonLd data={licenceSchema(s)} />
      {/* Hero */}
      <section aria-labelledby="lic-title" className="py-12 md:py-20">
        <Container>
          <Breadcrumb
            trail={[
              { label: "Home", href: "/" },
              { label: "Services", href: "/service/" },
              { label: group.label, href: `${group.base}/` },
              { label: s.name },
            ]}
          />
          <div className="mt-8 grid items-center gap-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-16">
            <Reveal>
              <Eyebrow>{`${group.eyebrow} · ${s.name}`}</Eyebrow>
              <h1
                id="lic-title"
                className="font-display mt-5 text-balance text-[1.8rem] font-bold leading-[1.05] tracking-[-0.035em] text-brand sm:text-5xl lg:text-[3.25rem]"
              >
                {s.h1}
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-7 text-ink-2 md:text-lg md:leading-8">{s.lead}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href={consultationHref}
                  className="group inline-flex h-12 items-center justify-center gap-2 rounded-[4px] bg-brand px-7 text-[15px] font-semibold !text-white no-underline shadow-[0_10px_24px_-12px_color-mix(in_srgb,var(--color-primary)_60%,transparent)] transition-colors hover:bg-brand-deep"
                >
                  Book a consultation
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="#lic-overview"
                  className="inline-flex h-12 items-center justify-center rounded-[4px] border border-line-2 bg-white px-7 text-[15px] font-semibold !text-brand no-underline transition-colors hover:bg-soft"
                >
                  {`What is ${s.name}`}
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <div className="relative overflow-hidden rounded-[2rem] bg-brand p-6 text-white shadow-[0_40px_80px_-40px_color-mix(in_srgb,var(--color-primary)_60%,transparent)] sm:p-8">
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-8 -top-8 size-40 rounded-full bg-accent/25 blur-2xl"
                />
                <div className="relative flex items-center gap-3">
                  <span className="grid size-11 place-items-center rounded-xl bg-accent text-brand">
                    <BadgeCheck className="size-5" aria-hidden />
                  </span>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">Key terms</p>
                </div>
                <ul className="relative mt-6 flex flex-wrap gap-2">
                  {s.keywords.map((k) => (
                    <li
                      key={k}
                      className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white/90"
                    >
                      {k}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* What is it */}
      <section id="lic-overview" aria-labelledby="lic-what-title" className="scroll-mt-32 border-t border-line bg-white py-16 md:py-24">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <Eyebrow>{`Understanding ${s.name}`}</Eyebrow>
              <h2 id="lic-what-title" className={sectionHeading}>
                {s.whatIs.heading}
              </h2>
              <div className="mt-6 space-y-4 text-base leading-8 text-ink-3">
                {s.whatIs.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.06}>
              <div className="relative aspect-video overflow-hidden rounded-[1.75rem] border border-line-2 bg-soft shadow-[0_30px_60px_-36px_color-mix(in_srgb,var(--color-primary)_55%,transparent)]">
                {hasPhoto ? (
                  <CoverPhoto image={s.image.src} alt={s.image.alt} sizes="(min-width: 1024px) 560px, 100vw" />
                ) : (
                  <div
                    role="img"
                    aria-label={s.image.alt}
                    className="relative grid size-full place-items-center overflow-hidden bg-brand text-white"
                  >
                    <div aria-hidden className="absolute -left-10 -top-10 size-56 rounded-full bg-accent/25 blur-3xl" />
                    <div aria-hidden className="absolute -bottom-12 -right-8 size-64 rounded-full bg-white/10 blur-3xl" />
                    <div className="relative flex flex-col items-center gap-4 px-6 text-center">
                      <span className="grid size-16 place-items-center rounded-2xl bg-accent text-brand">
                        <BadgeCheck className="size-8" aria-hidden />
                      </span>
                      <span className="font-display text-balance text-2xl font-bold tracking-[-0.02em] sm:text-4xl">
                        {s.name}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Why */}
      <section aria-labelledby="lic-why-title" className="py-16 md:py-24">
        <Container>
          <Reveal>
            <header className="max-w-2xl">
              <Eyebrow>Why it matters</Eyebrow>
              <h2 id="lic-why-title" className={sectionHeading}>
                {s.whyTitle}
              </h2>
            </header>
          </Reveal>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {s.why.map((w, i) => (
              <li key={w.title}>
                <Reveal delay={i * 0.05} className="h-full">
                  <div className="h-full rounded-[1.5rem] border border-line-2 bg-white p-6 shadow-[0_14px_30px_-24px_color-mix(in_srgb,var(--color-primary)_35%,transparent)]">
                    <span className="font-display grid size-10 place-items-center rounded-xl bg-brand text-sm font-bold text-accent">
                      {i + 1}
                    </span>
                    <h3 className="font-display mt-5 text-lg font-bold tracking-[-0.01em] text-brand">{w.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-ink-3">{w.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <FaqSimple
        id="lic-faq"
        title="Frequently Asked Questions"
        intro={`Still have questions about ${s.name}? Talk to the team and we will help.`}
        items={licenceFaqs(s)}
      />    </main>
  );
}
