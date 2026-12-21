import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { ssoSchema } from "@/lib/schema";
import { ArrowRight, Check, KeyRound } from "lucide-react";
import { CoverPhoto } from "@/components/blog/CoverPhoto";
import { FaqBlock } from "@/components/home/FaqBlock";
import { Breadcrumb, Eyebrow, sectionHeading } from "@/components/service/HubPage";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { consultationHref } from "@/lib/navigation";
import { sso, ssoFaqs } from "@/lib/sso";

/** SSO Registration Services page: one page, no task sub-pages. */
export function SsoPage() {
  return (
    <main id="content" className="bg-canvas">
      <JsonLd data={ssoSchema()} />
      {/* Hero */}
      <section aria-labelledby="sso-title" className="py-12 md:py-20">
        <Container>
          <Breadcrumb
            trail={[
              { label: "Home", href: "/" },
              { label: "Services", href: "/service/" },
              { label: "EPR", href: "/service/epr/" },
              { label: "SSO registration" },
            ]}
          />
          <div className="mt-8 grid items-center gap-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-16">
            <Reveal>
              <Eyebrow>EPR · Common portal</Eyebrow>
              <h1
                id="sso-title"
                className="font-display mt-5 text-balance text-[1.8rem] font-bold leading-[1.05] tracking-[-0.035em] text-brand sm:text-5xl lg:text-[3.25rem]"
              >
                {sso.h1}
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-7 text-ink-2 md:text-lg md:leading-8">{sso.lead}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href={consultationHref}
                  className="group inline-flex h-12 items-center justify-center gap-2 rounded-[4px] bg-brand px-7 text-[15px] font-semibold !text-white no-underline shadow-[0_10px_24px_-12px_color-mix(in_srgb,var(--color-primary)_60%,transparent)] transition-colors hover:bg-brand-deep"
                >
                  Book a consultation
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="#sso-overview"
                  className="inline-flex h-12 items-center justify-center rounded-[4px] border border-line-2 bg-white px-7 text-[15px] font-semibold !text-brand no-underline transition-colors hover:bg-soft"
                >
                  What is SSO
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
                    <KeyRound className="size-5" aria-hidden />
                  </span>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">At a glance</p>
                </div>
                <dl className="relative mt-6 divide-y divide-white/10 border-y border-white/10">
                  {sso.facts.map(([k, v]) => (
                    <div key={k} className="py-4">
                      <dt className="text-xs font-medium uppercase tracking-[0.1em] text-white/50">{k}</dt>
                      <dd className="mt-1 text-[15px] font-medium leading-6">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* What is SSO */}
      <section id="sso-overview" aria-labelledby="sso-what-title" className="scroll-mt-32 border-t border-line bg-white py-16 md:py-24">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <Eyebrow>Understanding SSO</Eyebrow>
              <h2 id="sso-what-title" className={sectionHeading}>
                {sso.whatIs.heading}
              </h2>
              <div className="mt-6 space-y-4 text-base leading-8 text-ink-3">
                {sso.whatIs.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.06}>
              <div className="relative aspect-video overflow-hidden rounded-[1.75rem] border border-line-2 bg-soft shadow-[0_30px_60px_-36px_color-mix(in_srgb,var(--color-primary)_55%,transparent)]">
                <CoverPhoto image={sso.image.src} alt={sso.image.alt} sizes="(min-width: 1024px) 560px, 100vw" />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* What CPCB changed */}
      <section aria-labelledby="sso-updates-title" className="py-16 md:py-24">
        <Container>
          <Reveal>
            <header className="max-w-2xl">
              <Eyebrow>Key updates</Eyebrow>
              <h2 id="sso-updates-title" className={sectionHeading}>
                {sso.updatesTitle}
              </h2>
            </header>
          </Reveal>
          <ol className="mt-10 grid gap-4 md:grid-cols-3">
            {sso.updates.map((u, i) => (
              <li key={u.title}>
                <Reveal delay={i * 0.05} className="h-full">
                  <div className="h-full rounded-[1.5rem] border border-line-2 bg-white p-6 shadow-[0_14px_30px_-24px_color-mix(in_srgb,var(--color-primary)_35%,transparent)]">
                    <span className="font-display grid size-10 place-items-center rounded-xl bg-brand text-sm font-bold text-accent">
                      {i + 1}
                    </span>
                    <h3 className="font-display mt-5 text-lg font-bold tracking-[-0.01em] text-brand">{u.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-ink-3">{u.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Benefits */}
      <section aria-labelledby="sso-benefits-title" className="border-t border-line bg-white py-16 md:py-24">
        <Container>
          <Reveal>
            <header className="max-w-2xl">
              <Eyebrow>Benefits</Eyebrow>
              <h2 id="sso-benefits-title" className={sectionHeading}>
                {sso.benefitsTitle}
              </h2>
            </header>
          </Reveal>
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {sso.benefits.map((b, i) => (
              <li key={b.title}>
                <Reveal delay={i * 0.05} className="h-full">
                  <div className="h-full rounded-2xl border border-line-2 bg-canvas p-6">
                    <span className="grid size-9 place-items-center rounded-lg bg-mint-1 text-brand">
                      <Check className="size-4" strokeWidth={3} />
                    </span>
                    <h3 className="font-display mt-4 text-lg font-bold tracking-[-0.01em] text-brand">{b.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-ink-3">{b.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <FaqBlock
        id="sso-faq"
        title="SSO registration: common questions"
        intro="Search or filter the answers about the common EPR portal and SSO, or talk to the team."
        items={ssoFaqs()}
      />
    </main>
  );
}
