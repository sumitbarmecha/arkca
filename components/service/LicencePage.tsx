import Link from "next/link";
import { ArrowRight, BadgeCheck } from "lucide-react";
import { CoverPhoto } from "@/components/blog/CoverPhoto";
import { FaqBlock } from "@/components/home/FaqBlock";
import { Breadcrumb, Eyebrow, sectionHeading } from "@/components/service/HubPage";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { licenceBase, licenceFaqs, type LicenceService } from "@/lib/licences";
import { consultationHref } from "@/lib/navigation";

/** Template for every licence / certification service page. Data lives in lib/licences.ts. */
export function LicencePage({ service: s }: { service: LicenceService }) {
  return (
    <main id="content" className="bg-canvas">
      {/* Hero */}
      <section aria-labelledby="lic-title" className="py-12 md:py-20">
        <Container>
          <Breadcrumb
            trail={[
              { label: "Home", href: "/" },
              { label: "Services", href: "/service/" },
              { label: "Licences & Certifications", href: `${licenceBase}/` },
              { label: s.name },
            ]}
          />
          <div className="mt-8 grid items-center gap-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-16">
            <Reveal>
              <Eyebrow>{`Licences · ${s.name}`}</Eyebrow>
              <h1
                id="lic-title"
                className="font-display mt-5 text-balance text-[2.3rem] font-bold leading-[1.05] tracking-[-0.035em] text-brand sm:text-5xl lg:text-[3.25rem]"
              >
                {s.h1}
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-7 text-ink-2 md:text-lg md:leading-8">{s.lead}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href={consultationHref}
                  className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brand px-7 text-[15px] font-semibold !text-white no-underline shadow-[0_10px_24px_-12px_color-mix(in_srgb,var(--color-primary)_60%,transparent)] transition-colors hover:bg-brand-deep"
                >
                  Book a consultation
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="#lic-overview"
                  className="inline-flex h-12 items-center justify-center rounded-full border border-line-2 bg-white px-7 text-[15px] font-semibold !text-brand no-underline transition-colors hover:bg-soft"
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
                <CoverPhoto image={s.image.src} alt={s.image.alt} sizes="(min-width: 1024px) 560px, 100vw" />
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

      <FaqBlock
        id="lic-faq"
        title={`${s.name}: common questions`}
        intro={`Search or filter the answers about ${s.name}, or talk to the team.`}
        items={licenceFaqs(s)}
      />
    </main>
  );
}
