import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { aboutSchema } from "@/lib/schema";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  Compass,
  Mail,
  MapPin,
  Phone,
  Target,
} from "lucide-react";
import { BrandCollage } from "@/components/about/BrandCollage";
import { ValueCard } from "@/components/about/ValueCard";
import { TrustLogoCarousel } from "@/components/home/TrustLogoCarousel";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { aboutMission, aboutStory, aboutValues, aboutVision, founders } from "@/lib/about";
import { aboutImages, aboutStats, offices, pillars } from "@/lib/about-facts";
import { asset } from "@/lib/assetPath";
import { consultationHref, contactDetails, socialLinks } from "@/lib/navigation";

export const metadata: Metadata = {
  title: "About ARKCA Corporate Solutions | Regulatory Compliance Experts",
  description:
    "ARKCA Corporate Solutions helps organisations simplify regulatory processes, meet legal requirements and stay ahead of evolving regulations. Offices in Delhi, Mumbai, Kolkata and Guwahati.",
  alternates: { canonical: "/about-arkca/" },
};

const pillarTone = {
  mint: "bg-mint-1 hover:bg-mint-2/60",
  lavender: "bg-lav-1 hover:bg-lav-2/60",
  sky: "bg-sky-1 hover:bg-sky-2/60",
  peach: "bg-peach-1 hover:bg-peach-2/60",
} as const;

function Eyebrow({ children, dark = false }: { children: string; dark?: boolean }) {
  return (
    <p
      className={
        dark
          ? "inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/85"
          : "inline-flex items-center gap-2 rounded-full border border-line-2 bg-white px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-3"
      }
    >
      <span className="size-1.5 rounded-full bg-accent shadow-[0_0_0_4px_color-mix(in_srgb,var(--brand-accent)_25%,transparent)]" />
      {children}
    </p>
  );
}

const h2 =
  "font-display mt-5 text-balance text-[1.65rem] font-bold leading-[1.1] tracking-[-0.03em] text-brand sm:text-4xl lg:text-[2.75rem]";

export default function AboutPage() {
  return (
    <main id="content" className="bg-canvas">
      <JsonLd data={aboutSchema()} />
      {/* Hero */}
      <section aria-labelledby="about-hero-title" className="overflow-x-clip py-12 md:py-20">
        <Container>
          <nav aria-label="Breadcrumb" className="text-sm text-ink-4">
            <ol className="flex items-center gap-1.5">
              <li>
                <Link href="/" className="no-underline hover:text-brand">
                  Home
                </Link>
              </li>
              <li aria-hidden>
                <ChevronRight className="size-3.5" />
              </li>
              <li aria-current="page" className="font-medium text-brand">
                About us
              </li>
            </ol>
          </nav>

          <div className="mt-8 grid items-center gap-14 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-16">
            <Reveal>
              <Eyebrow>About us</Eyebrow>
              <h1
                id="about-hero-title"
                className="font-display mt-5 text-balance text-[1.95rem] font-bold leading-[1.05] tracking-[-0.035em] text-brand sm:text-5xl lg:text-[3.5rem]"
              >
                Compliance that helps your business{" "}
                <span className="bg-[linear-gradient(transparent_62%,color-mix(in_srgb,var(--brand-accent)_55%,transparent)_62%)] [box-decoration-break:clone]">
                  move forward
                </span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-ink-2 md:text-lg md:leading-8">
                {aboutStory.lead}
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
                  href="#offices"
                  className="inline-flex h-12 items-center justify-center rounded-[4px] border border-line-2 bg-white px-7 text-[15px] font-semibold !text-brand no-underline transition-colors hover:bg-soft"
                >
                  Find an office
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <BrandCollage priority />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Stats band */}
      <section aria-label="ARKCA at a glance" className="bg-brand text-white">
        <Container>
          <dl className="grid grid-cols-2 lg:grid-cols-4">
            {aboutStats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.05}>
                <div
                  className={`flex h-full flex-col px-1 py-8 sm:px-6 md:py-10 ${
                    i > 0 ? "lg:border-l lg:border-white/10" : ""
                  } ${i % 2 === 1 ? "max-lg:border-l max-lg:border-white/10 max-lg:pl-6" : ""} ${
                    i > 1 ? "max-lg:border-t max-lg:border-white/10" : ""
                  }`}
                >
                  <dd className="font-display text-4xl font-bold leading-none tracking-[-0.04em] md:text-5xl">
                    {s.value}
                  </dd>
                  <dt className="mt-3 text-sm font-semibold text-accent">{s.label}</dt>
                  <p className="mt-1 text-[13px] leading-5 text-white/60">{s.note}</p>
                </div>
              </Reveal>
            ))}
          </dl>
        </Container>
      </section>

      {/* Story */}
      <section aria-labelledby="story-title" className="overflow-x-clip bg-white py-16 md:py-24">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <figure className="relative">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] sm:aspect-[5/4]">
                  <Image
                    src={asset(aboutImages.recycling.src)}
                    alt={aboutImages.recycling.alt}
                    fill
                    sizes="(min-width: 1024px) 560px, 92vw"
                    className="object-cover object-[50%_65%]"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-brand-night/70 via-transparent to-transparent"
                  />
                  <figcaption className="absolute inset-x-5 bottom-5 text-sm font-medium text-white/90 sm:inset-x-7 sm:bottom-7">
                    Waste does not manage itself. Rules like EPR make sure someone is accountable.
                  </figcaption>
                </div>
              </figure>
            </Reveal>

            <Reveal delay={0.06}>
              <Eyebrow>Our story</Eyebrow>
              <h2 id="story-title" className={h2}>
                Practical compliance, with a client-first approach
              </h2>
              <div className="mt-6 space-y-4 text-base leading-8 text-ink-3">
                {aboutStory.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <blockquote className="font-display mt-8 border-l-2 border-brand pl-5 text-xl font-bold leading-snug tracking-[-0.02em] text-brand">
                Compliance should drive business growth, not just satisfy legal requirements.
              </blockquote>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* What we do */}
      <section aria-labelledby="pillars-title" className="py-16 md:py-24">
        <Container>
          <Reveal>
            <header className="max-w-2xl">
              <Eyebrow>What we do</Eyebrow>
              <h2 id="pillars-title" className={h2}>
                One team for every registration your business depends on
              </h2>
              <p className="mt-4 text-[15px] leading-7 text-ink-4 md:text-base">
                From environmental compliance to company setup and customs, these are the services
                we handle every day.
              </p>
            </header>
          </Reveal>

          <div className="mt-10 grid gap-4 md:mt-12 md:grid-cols-2">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={(i % 2) * 0.05} className="h-full">
                <Link
                  href={p.href}
                  className={`group flex h-full flex-col rounded-[1.75rem] p-6 no-underline transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_26px_50px_-30px_color-mix(in_srgb,var(--color-primary)_50%,transparent)] sm:p-8 ${pillarTone[p.tone]}`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-xl font-bold leading-snug tracking-[-0.02em] text-brand sm:text-2xl">
                      {p.title}
                    </h3>
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-brand transition-all duration-300 group-hover:rotate-45 group-hover:bg-brand group-hover:text-white">
                      <ArrowUpRight className="size-[18px]" aria-hidden />
                    </span>
                  </div>
                  <p className="mt-3 max-w-md text-[15px] leading-7 text-ink-3">{p.text}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {p.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-lg bg-white px-3 py-1.5 text-[13px] font-medium leading-5 text-brand"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Values */}
      <section aria-labelledby="values-title" className="border-t border-line bg-white py-16 md:py-24">
        <Container>
          <Reveal>
            <header className="max-w-2xl">
              <Eyebrow>Our values</Eyebrow>
              <h2 id="values-title" className={h2}>
                Why choose ARKCA Corporate
              </h2>
              <p className="mt-4 text-[15px] leading-7 text-ink-4 md:text-base">
                Four principles shape how we advise, file and follow through.
              </p>
            </header>
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 md:mt-12 lg:grid-cols-4">
            {aboutValues.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.04} className="h-full">
                <ValueCard {...v} />
              </Reveal>
            ))}
          </div>

          <div className="mt-5 grid gap-5 lg:grid-cols-2">
            <Reveal className="h-full">
              <article className="relative h-full overflow-hidden rounded-[2rem] bg-brand p-7 text-white md:p-10">
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-12 -top-12 size-52 rounded-full bg-accent/20 blur-3xl"
                />
                <span className="relative grid size-12 place-items-center rounded-2xl bg-accent text-brand">
                  <Compass className="size-6" aria-hidden />
                </span>
                <h3 className="font-display relative mt-6 text-2xl font-bold tracking-[-0.02em]">
                  {aboutVision.title}
                </h3>
                <p className="relative mt-3 text-base leading-8 text-white/75">{aboutVision.text}</p>
              </article>
            </Reveal>
            <Reveal delay={0.05} className="h-full">
              <article className="h-full rounded-[2rem] bg-amber-1 p-7 md:p-10">
                <span className="grid size-12 place-items-center rounded-2xl bg-white text-amber-ink shadow-[0_6px_14px_-8px_color-mix(in_srgb,var(--color-primary)_35%,transparent)]">
                  <Target className="size-6" aria-hidden />
                </span>
                <h3 className="font-display mt-6 text-2xl font-bold tracking-[-0.02em] text-brand">
                  {aboutMission.title}
                </h3>
                <p className="mt-3 text-base leading-8 text-ink-3">{aboutMission.text}</p>
              </article>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Founders */}
      <section id="founders" aria-labelledby="founders-title" className="py-16 md:py-24">
        <Container>
          <Reveal>
            <header className="max-w-2xl">
              <Eyebrow>Leadership</Eyebrow>
              <h2 id="founders-title" className={h2}>
                From the founders&apos; desk
              </h2>
            </header>
          </Reveal>
          <div className="mt-10 grid gap-5 md:mt-12 lg:grid-cols-2">
            {founders.map((f, i) => (
              <Reveal key={f.name} delay={i * 0.05} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-[2rem] border border-line-2 bg-white shadow-[0_14px_36px_-24px_color-mix(in_srgb,var(--color-primary)_35%,transparent)] transition-shadow duration-300 hover:shadow-[0_30px_60px_-30px_color-mix(in_srgb,var(--color-primary)_45%,transparent)]">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-brand sm:aspect-[16/10]">
                    {f.image ? (
                      <Image
                        src={asset(f.image)}
                        alt={`${f.name}, ${f.role}`}
                        fill
                        sizes="(min-width: 1024px) 560px, 100vw"
                        className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    ) : (
                      <>
                        <div
                          aria-hidden
                          className="absolute -right-10 -top-10 size-64 rounded-full bg-accent/20 blur-3xl"
                        />
                        <div
                          aria-hidden
                          className="absolute inset-0 bg-[radial-gradient(circle_at_20%_120%,color-mix(in_srgb,var(--color-accent)_25%,transparent),transparent_60%)]"
                        />
                        <span
                          aria-hidden
                          className="font-display absolute inset-0 grid place-items-center text-[9rem] font-bold leading-none tracking-[-0.06em] text-accent/90 sm:text-[11rem]"
                        >
                          {f.initials}
                        </span>
                      </>
                    )}
                    <div
                      aria-hidden
                      className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-brand-night/85 via-brand-night/30 to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-7">
                      <h3 className="font-display text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
                        {f.name}
                      </h3>
                      <p className="mt-1 inline-flex rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.1em] backdrop-blur">
                        {f.role}
                      </p>
                    </div>
                  </div>
                  <div className="space-y-4 p-6 text-[15px] leading-7 text-ink-3 sm:p-8">
                    {f.bio.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Offices */}
      <section
        id="offices"
        aria-labelledby="offices-title"
        className="scroll-mt-24 border-t border-line bg-white py-16 md:py-24"
      >
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
            <Reveal>
              <div className="lg:sticky lg:top-[calc(var(--header-height)+2rem)]">
                <Eyebrow>Our offices</Eyebrow>
                <h2 id="offices-title" className={h2}>
                  Find us across four cities
                </h2>
                <p className="mt-4 max-w-md text-[15px] leading-7 text-ink-4 md:text-base">
                  Send your message or enquiry and our team will contact you within 24 hours.
                </p>

                <div className="mt-6 space-y-3 rounded-2xl border border-line bg-canvas p-5">
                  <a
                    href={`mailto:${contactDetails.email}`}
                    className="flex items-center gap-3 break-all text-sm font-medium text-brand no-underline hover:underline"
                  >
                    <Mail className="size-4 shrink-0" aria-hidden />
                    {contactDetails.email}
                  </a>
                  <a
                    href={`tel:${contactDetails.phoneHref}`}
                    className="flex items-center gap-3 text-sm font-medium text-brand no-underline hover:underline"
                  >
                    <Phone className="size-4 shrink-0" aria-hidden />
                    {contactDetails.phoneDisplay}
                  </a>
                  <ul className="flex flex-wrap gap-2 pt-2">
                    {socialLinks.map((l) => (
                      <li key={l.href}>
                        <a
                          href={l.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-full border border-line-2 bg-white px-3 py-1 text-xs font-semibold text-brand no-underline transition-colors hover:border-brand"
                        >
                          {l.label}
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>

            <ul className="grid gap-4 sm:grid-cols-2">
              {offices.map((o, i) => (
                <li key={o.city}>
                  <Reveal delay={(i % 2) * 0.05} className="h-full">
                    <article className="group flex h-full flex-col rounded-[1.75rem] border border-line bg-canvas p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:bg-white hover:shadow-[0_26px_50px_-30px_color-mix(in_srgb,var(--color-primary)_50%,transparent)]">
                      <span className="grid size-11 place-items-center rounded-xl bg-white text-brand shadow-[0_6px_14px_-8px_color-mix(in_srgb,var(--color-primary)_35%,transparent)] transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
                        <MapPin className="size-5" aria-hidden />
                      </span>
                      <h3 className="font-display mt-5 text-xl font-bold tracking-[-0.02em] text-brand">
                        {o.city}
                      </h3>
                      <address className="mt-2 flex-1 text-sm not-italic leading-6 text-ink-4">
                        {o.address}
                      </address>
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(o.mapQuery)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand no-underline"
                      >
                        <span className="border-b border-brand/30 transition-colors group-hover:border-brand">
                          Get directions
                        </span>
                        <ArrowUpRight
                          className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          aria-hidden
                        />
                        <span className="sr-only"> to the {o.city} office (opens in a new tab)</span>
                      </a>
                    </article>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Clients */}
      <section aria-labelledby="clients-title" className="py-16 md:py-20">
        <Container>
          <Reveal>
            <header className="mx-auto max-w-2xl text-center">
              <h2 id="clients-title" className="font-display text-[1.75rem] font-bold leading-tight tracking-[-0.03em] text-brand sm:text-3xl">
                Businesses that believe in us
              </h2>
            </header>
            <div className="mt-8">
              <TrustLogoCarousel />
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Closing CTA */}
      <section aria-label="Talk to ARKCA" className="pb-16 md:pb-24">
        <Container>
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] bg-brand-night px-6 py-12 text-white sm:px-10 md:px-14 md:py-16">
              <div
                aria-hidden
                className="pointer-events-none absolute -left-10 -top-10 size-64 rounded-full bg-accent/15 blur-3xl"
              />
              <div className="relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
                <div className="max-w-2xl">
                  <Eyebrow dark>Let&apos;s talk</Eyebrow>
                  <p className="font-display mt-5 text-balance text-2xl font-bold leading-[1.1] tracking-[-0.03em] sm:text-4xl">
                    Not sure what applies to your business?
                  </p>
                  <p className="mt-3 text-base leading-7 text-white/65">
                    Tell us what you make, import or sell. We will map the registrations you need.
                  </p>
                </div>
                <Link
                  href={consultationHref}
                  className="group inline-flex h-12 w-fit shrink-0 items-center justify-center gap-2 rounded-[4px] bg-accent px-7 text-[15px] font-semibold !text-brand no-underline transition-colors hover:bg-accent-soft"
                >
                  Book a consultation
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </main>
  );
}
