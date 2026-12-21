import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { contactSchema } from "@/lib/schema";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CalendarCheck, Clock, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { Breadcrumb, Eyebrow, sectionHeading } from "@/components/service/HubPage";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { offices } from "@/lib/about-facts";
import { consultationHref, contactDetails, socialLinks } from "@/lib/navigation";

export const metadata: Metadata = {
  title: "Contact ARKCA Corporate | Offices in Delhi, Mumbai, Kolkata and Guwahati",
  description:
    "Send an enquiry to ARKCA Corporate Solutions. Email, call, book a consultation or visit one of our four offices. We reply within 24 hours.",
  alternates: { canonical: "/contact-us/" },
};

const channels = [
  {
    icon: Mail,
    label: "Email",
    value: contactDetails.email,
    href: `mailto:${contactDetails.email}`,
    note: "Best for documents and detailed questions",
  },
  {
    icon: Phone,
    label: "Call",
    value: contactDetails.phoneDisplay,
    href: `tel:${contactDetails.phoneHref}`,
    note: "Speak to the team directly",
  },
  {
    icon: CalendarCheck,
    label: "Consultation",
    value: "Book a 30-minute call",
    href: consultationHref,
    note: "Pick a time that suits you",
  },
] as const;

export default function ContactPage() {
  return (
    <main id="content" className="bg-canvas">
      <JsonLd data={contactSchema()} />
      {/* Hero */}
      <section aria-labelledby="contact-title" className="pb-10 pt-12 md:pb-14 md:pt-16">
        <Container>
          <Breadcrumb trail={[{ label: "Home", href: "/" }, { label: "Contact us" }]} />
          <Reveal>
            <div className="mt-8 max-w-3xl">
              <Eyebrow>Contact us</Eyebrow>
              <h1
                id="contact-title"
                className="font-display mt-5 text-balance text-[1.8rem] font-bold leading-[1.05] tracking-[-0.035em] text-brand sm:text-5xl lg:text-[3.5rem]"
              >
                Let&apos;s talk about what your business needs
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-ink-2 md:text-lg md:leading-8">
                Fill in the form to connect with ARKCA, or reach us the way you prefer. We reply to every
                enquiry within 24 hours.
              </p>
            </div>
          </Reveal>

          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {channels.map((c, i) => (
              <li key={c.label}>
                <Reveal delay={i * 0.05} className="h-full">
                  <a
                    href={c.href}
                    {...(c.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                    className="group relative flex h-full items-start gap-4 rounded-[1.5rem] border border-line-2 bg-white p-5 no-underline shadow-[0_14px_30px_-24px_color-mix(in_srgb,var(--color-primary)_35%,transparent)] transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-[0_28px_50px_-28px_color-mix(in_srgb,var(--color-primary)_50%,transparent)] sm:p-6"
                  >
                    <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-canvas text-brand transition-colors group-hover:bg-brand group-hover:text-accent">
                      <c.icon className="size-5" aria-hidden />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-4">
                        {c.label}
                      </span>
                      <span className="font-display mt-1 block break-words text-[17px] font-bold tracking-[-0.01em] text-brand">
                        {c.value}
                      </span>
                      <span className="mt-1 block text-sm text-ink-4">{c.note}</span>
                    </span>
                    <ArrowUpRight
                      className="size-5 text-ink-5 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
                      aria-hidden
                    />
                  </a>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Form + side panel */}
      <section aria-labelledby="form-title" className="pb-16 md:pb-24">
        <Container>
          <div className="grid gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-8">
            <Reveal>
              <div className="rounded-[2rem] border border-line-2 bg-white p-6 shadow-[0_30px_60px_-40px_color-mix(in_srgb,var(--color-primary)_40%,transparent)] sm:p-9">
                <h2 id="form-title" className="font-display text-2xl font-bold tracking-[-0.02em] text-brand sm:text-3xl">
                  Fill this form up to connect with ARKCA
                </h2>
                <p className="mt-2 text-[15px] leading-7 text-ink-4">
                  Tell us which service you are looking at and how to reach you.
                </p>
                <div className="mt-8">
                  <ContactForm />
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <aside className="relative flex h-full flex-col overflow-hidden rounded-[2rem] bg-brand p-6 text-white sm:p-9">
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-12 -top-12 size-56 rounded-full bg-accent/25 blur-3xl"
                />
                <p className="relative text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
                  What happens next
                </p>
                <h2 className="font-display relative mt-2 text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
                  A clear answer, fast
                </h2>
                <ol className="relative mt-7 space-y-5">
                  {[
                    ["We read your enquiry", "A specialist looks at what you need and what applies."],
                    ["You hear back within 24 hours", "By phone or email, with the next step."],
                    ["Consultation and checklist", "A short call, then a document checklist for your case."],
                  ].map(([t, d], i) => (
                    <li key={t} className="flex gap-4">
                      <span className="font-display grid size-9 shrink-0 place-items-center rounded-xl bg-accent text-sm font-bold text-brand">
                        {i + 1}
                      </span>
                      <span>
                        <span className="font-display block text-base font-bold">{t}</span>
                        <span className="mt-0.5 block text-sm leading-6 text-white/70">{d}</span>
                      </span>
                    </li>
                  ))}
                </ol>
                <div className="relative mt-8 flex items-center gap-3 rounded-2xl bg-white/10 p-4 text-sm">
                  <Clock className="size-5 shrink-0 text-accent" aria-hidden />
                  <span className="text-white/85">Replies within 24 hours on every enquiry.</span>
                </div>
                <div className="relative mt-auto pt-8">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/50">Follow us</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {socialLinks.map((s) => (
                      <li key={s.href}>
                        <a
                          href={s.href}
                          target="_blank"
                          rel="noreferrer"
                          className="rounded-full border border-white/20 px-3.5 py-1.5 text-sm font-medium !text-white no-underline transition-colors hover:border-accent hover:!text-accent"
                        >
                          {s.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </aside>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Offices */}
      <section
        id="offices"
        aria-labelledby="contact-offices-title"
        className="scroll-mt-24 border-t border-line bg-white py-16 md:py-24"
      >
        <Container>
          <Reveal>
            <header className="max-w-2xl">
              <Eyebrow>Our offices</Eyebrow>
              <h2 id="contact-offices-title" className={sectionHeading}>
                Visit us in four cities
              </h2>
            </header>
          </Reveal>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 md:mt-12">
            {offices.map((o, i) => (
              <li key={o.city}>
                <Reveal delay={i * 0.05} className="h-full">
                  <article className="group flex h-full flex-col rounded-[1.5rem] border border-line-2 bg-canvas p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_28px_50px_-28px_color-mix(in_srgb,var(--color-primary)_50%,transparent)]">
                    <span className="grid size-11 place-items-center rounded-xl bg-white text-brand transition-colors group-hover:bg-brand group-hover:text-accent">
                      <MapPin className="size-5" aria-hidden />
                    </span>
                    <h3 className="font-display mt-5 text-xl font-bold tracking-[-0.01em] text-brand">{o.city}</h3>
                    <p className="mt-2 flex-1 text-sm leading-6 text-ink-3">{o.address}</p>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(o.mapQuery)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand no-underline"
                    >
                      <span className="border-b border-brand/30 transition-colors group-hover:border-brand">Get directions</span>
                      <ArrowUpRight className="size-4" aria-hidden />
                    </a>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>

          <Reveal className="mt-12">
            <div className="flex flex-col items-start justify-between gap-5 rounded-[2rem] bg-brand-night p-7 text-white sm:flex-row sm:items-center sm:p-10">
              <div>
                <h3 className="font-display text-2xl font-bold tracking-[-0.02em]">Rather talk first?</h3>
                <p className="mt-1 text-[15px] text-white/70">Book a free 30-minute virtual consultation.</p>
              </div>
              <Link
                href={consultationHref}
                className="group inline-flex h-12 shrink-0 items-center gap-2 rounded-[4px] bg-accent px-7 text-sm font-semibold !text-brand no-underline transition-colors hover:bg-accent-soft"
              >
                Book a consultation
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
              </Link>
            </div>
          </Reveal>
        </Container>
      </section>
    </main>
  );
}
