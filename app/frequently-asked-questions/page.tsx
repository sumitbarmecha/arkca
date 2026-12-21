import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqPageSchema } from "@/lib/schema";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FaqExplorer } from "@/components/home/FaqExplorer";
import { Breadcrumb, Eyebrow } from "@/components/service/HubPage";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { siteFaqs } from "@/lib/faq-page";
import { consultationHref } from "@/lib/navigation";

export const metadata: Metadata = {
  title: "Frequently Asked Questions | ARKCA Corporate",
  description:
    "Answers to the most asked questions about EPR, imports and customs, product approvals, export registrations and business credentials.",
  alternates: { canonical: "/frequently-asked-questions/" },
};

export default function FaqPage() {
  return (
    <main id="content" className="bg-canvas">
      <JsonLd data={faqPageSchema()} />
      <section aria-labelledby="faq-page-title" className="py-12 md:py-20">
        <Container>
          <Breadcrumb trail={[{ label: "Home", href: "/" }, { label: "Frequently asked questions" }]} />
          <Reveal>
            <div className="mt-8 max-w-3xl">
              <Eyebrow>FAQ</Eyebrow>
              <h1
                id="faq-page-title"
                className="font-display mt-5 text-balance text-[1.8rem] font-bold leading-[1.05] tracking-[-0.035em] text-brand sm:text-5xl lg:text-[3.25rem]"
              >
                Frequently Asked Questions
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-ink-2 md:text-lg md:leading-8">
                The questions we hear most about our services. Search or filter by topic, or talk to the
                team if yours is not here.
              </p>
            </div>
          </Reveal>
          <div className="mt-10 md:mt-12">
            <FaqExplorer items={siteFaqs} />
          </div>
          <Link
            href={consultationHref}
            className="mt-10 inline-flex h-12 items-center justify-center gap-2 rounded-[4px] bg-brand px-7 text-[15px] font-semibold !text-white no-underline transition-colors hover:bg-brand-deep"
          >
            Book a consultation
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </Container>
      </section>
    </main>
  );
}
