import Link from "next/link";
import { Mail, Phone, Plus } from "lucide-react";
import type { FaqEntry } from "@/components/home/FaqExplorer";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { consultationHref, contactDetails } from "@/lib/navigation";

/**
 * Minimal FAQ: heading and buttons on the left, plain divided accordion rows on the right.
 * Native <details>, so it works without client JS.
 */
export function FaqSimple({
  items,
  id = "faq",
  title = "Frequently Asked Questions",
  intro = "Still have questions? Talk to the team and we will help.",
}: {
  items: FaqEntry[];
  id?: string;
  title?: string;
  intro?: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line-2 bg-white py-16 md:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div className="lg:sticky lg:top-[calc(var(--header-height)+2rem)]">
              <h2
                id={`${id}-title`}
                className="font-display text-balance text-[1.65rem] font-bold leading-[1.1] tracking-[-0.03em] text-brand sm:text-4xl"
              >
                {title}
              </h2>
              <p className="mt-4 max-w-md text-[15px] leading-7 text-ink-4">{intro}</p>
              <Link
                href={consultationHref}
                className="mt-6 inline-flex h-11 items-center rounded-[4px] bg-accent px-5 text-sm font-semibold !text-brand no-underline transition-colors hover:bg-accent-soft"
              >
                Contact Us              </Link>
              <div className="mt-6 space-y-2 text-sm">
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
          </Reveal>

          <Reveal delay={0.05}>
            <div className="divide-y divide-line-2 border-b border-line-2">
              {items.map((f) => (
                <details key={f.question} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-[16px] font-medium leading-6 text-brand [&::-webkit-details-marker]:hidden">
                    {f.question}
                    <Plus
                      className="mt-0.5 size-5 shrink-0 text-brand transition-transform group-open:rotate-45"
                      aria-hidden
                    />
                  </summary>
                  <div className="mt-3 max-w-xl text-[15px] leading-7 text-ink-3">
                    <p>{f.answer}</p>
                    {f.list ? (
                      <ul className="mt-3 space-y-1.5">
                        {f.list.map((x) => (
                          <li key={x} className="flex gap-2.5">
                            <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
                            {x}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                    {f.link ? (
                      <Link href={f.link.href} className="mt-3 inline-block font-semibold !text-brand underline underline-offset-4">
                        {f.link.label}
                      </Link>
                    ) : null}
                  </div>
                </details>
              ))}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
