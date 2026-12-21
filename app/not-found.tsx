import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, Mail, Phone } from "lucide-react";
import { Eyebrow } from "@/components/service/HubPage";
import { Container } from "@/components/ui/Container";
import { hubs } from "@/lib/hubs";
import { consultationHref, contactDetails } from "@/lib/navigation";

export const metadata: Metadata = {
  title: "Page not found | ARKCA Corporate",
  description: "The page you are looking for does not exist or has moved.",
  robots: { index: false, follow: true },
};

const popular = [
  { label: "EPR for plastic waste", href: "/service/epr/plastic-waste/" },
  { label: "BIS CRS certification", href: "/service/certification-and-compliances/bis-crs/" },
  { label: "IEC registration", href: "/service/business-setup-certifications/iec-registration-and-compliance/" },
  { label: "Company formation", href: "/service/business-setup-certifications/company-formation/" },
  { label: "Frequently asked questions", href: "/frequently-asked-questions/" },
  { label: "Insights", href: "/blogs/" },
];

export default function NotFound() {
  return (
    <main id="content" data-page-type="not_found" className="bg-canvas">
      <section aria-labelledby="nf-title" className="py-16 md:py-24">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <Eyebrow>Error 404</Eyebrow>
            <p
              aria-hidden
              className="font-display mt-6 text-[7rem] font-bold leading-none tracking-[-0.05em] text-brand/10 sm:text-[10rem]"
            >
              404
            </p>
            <h1
              id="nf-title"
              className="font-display -mt-6 text-balance text-[1.7rem] font-bold leading-[1.08] tracking-[-0.03em] text-brand sm:-mt-10 sm:text-5xl"
            >
              We could not find that page
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-ink-3 md:text-lg md:leading-8">
              The link may be out of date, or the page may have moved. Try one of the sections below, or
              talk to the team and we will point you to the right place.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/"
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-[4px] bg-brand px-7 text-[15px] font-semibold !text-white no-underline transition-colors hover:bg-brand-deep"
              >
                Back to home
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
              </Link>
              <Link
                href={consultationHref}
                className="inline-flex h-12 items-center justify-center rounded-[4px] border border-line-2 bg-white px-7 text-[15px] font-semibold !text-brand no-underline transition-colors hover:bg-soft"
              >
                Book a consultation
              </Link>
            </div>
          </div>

          <div className="mx-auto mt-14 grid max-w-5xl gap-8 md:mt-20 lg:grid-cols-[1.2fr_1fr]">
            <div className="rounded-[1.75rem] border border-line-2 bg-white p-6 sm:p-8">
              <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-4">
                <Compass className="size-4 text-brand" aria-hidden />
                Browse our services
              </p>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {hubs.map((h) => (
                  <li key={h.slug}>
                    <Link
                      href={h.path}
                      className="group flex h-full items-center justify-between gap-3 rounded-xl border border-line-2 px-4 py-3.5 text-sm font-semibold text-brand no-underline transition-colors hover:bg-soft"
                    >
                      {h.name}
                      <ArrowRight className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[1.75rem] border border-line-2 bg-white p-6 sm:p-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-4">Popular pages</p>
              <ul className="mt-5 space-y-2.5">
                {popular.map((p) => (
                  <li key={p.href}>
                    <Link href={p.href} className="text-[15px] font-medium !text-brand underline-offset-4 hover:underline">
                      {p.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-6 space-y-2 border-t border-line-2 pt-5 text-sm">
                <a
                  href={`mailto:${contactDetails.email}`}
                  className="flex items-center gap-2.5 break-all text-ink-2 no-underline hover:text-brand"
                >
                  <Mail className="size-4 shrink-0 text-brand" aria-hidden />
                  {contactDetails.email}
                </a>
                <a
                  href={`tel:${contactDetails.phoneHref}`}
                  className="flex items-center gap-2.5 text-ink-2 no-underline hover:text-brand"
                >
                  <Phone className="size-4 shrink-0 text-brand" aria-hidden />
                  {contactDetails.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
