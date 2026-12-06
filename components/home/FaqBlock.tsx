import { ArrowRight, Mail, MessageCircleQuestion, Phone } from "lucide-react";
import { FaqExplorer, type FaqEntry } from "@/components/home/FaqExplorer";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { consultationHref, contactDetails } from "@/lib/navigation";

type FaqBlockProps = {
  items: FaqEntry[];
  id?: string;
  eyebrow?: string;
  title?: string;
  intro?: string;
};

/**
 * Shared FAQ section: sticky intro with a contact card on the left and the interactive
 * explorer on the right. Used on the home page, hub pages, EPR stream pages and task pages.
 */
export function FaqBlock({
  items,
  id = "faq",
  eyebrow = "FAQ",
  title = "Questions, answered",
  intro = "The things businesses ask us most before they start. Search, filter, or talk to a person.",
}: FaqBlockProps) {
  const titleId = `${id}-title`;
  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className="relative overflow-clip border-t border-line-2 bg-soft-2 py-16 md:py-24"
    >
      <span
        aria-hidden
        className="font-display pointer-events-none absolute -right-6 -top-10 select-none text-[22rem] font-bold leading-none text-brand/[0.035] max-lg:hidden"
      >
        ?
      </span>

      <Container className="relative">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16 xl:gap-24">
          <Reveal>
            <div className="lg:sticky lg:top-[calc(var(--header-height)+2rem)]">
              <p className="inline-flex items-center gap-2 rounded-full border border-line-2 bg-white/70 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-3">
                <span className="size-1.5 rounded-full bg-mid shadow-[0_0_0_4px_color-mix(in_srgb,var(--c-mid)_18%,transparent)]" />
                {eyebrow}
              </p>
              <h2
                id={titleId}
                className="font-display mt-5 text-balance text-[2rem] font-bold leading-[1.1] tracking-[-0.03em] text-brand sm:text-4xl lg:text-[2.75rem]"
              >
                {title}
              </h2>
              <p className="mt-4 max-w-md text-[15px] leading-7 text-ink-4 md:text-base">{intro}</p>

              <div className="relative mt-6 overflow-hidden rounded-[1.25rem] bg-brand p-5 text-white">
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-8 -top-8 size-36 rounded-full bg-accent/20 blur-2xl"
                />
                <span className="relative grid size-11 place-items-center rounded-xl bg-accent text-brand">
                  <MessageCircleQuestion className="size-5" aria-hidden />
                </span>
                <p className="font-display relative mt-4 text-lg font-bold tracking-[-0.01em]">
                  Still have a question?
                </p>
                <p className="relative mt-1 text-sm leading-6 text-white/65">
                  Send us your question and the team will get back to you.
                </p>
                <div className="relative mt-4 space-y-2 text-sm">
                  <a
                    href={`mailto:${contactDetails.email}`}
                    className="flex items-center gap-2.5 break-all text-white/85 no-underline hover:text-accent"
                  >
                    <Mail className="size-4 shrink-0" aria-hidden />
                    {contactDetails.email}
                  </a>
                  <a
                    href={`tel:${contactDetails.phoneHref}`}
                    className="flex items-center gap-2.5 text-white/85 no-underline hover:text-accent"
                  >
                    <Phone className="size-4 shrink-0" aria-hidden />
                    {contactDetails.phoneDisplay}
                  </a>
                </div>
                <a
                  href={consultationHref}
                  className="group relative mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-accent px-5 text-sm font-semibold !text-brand no-underline transition-colors hover:bg-accent-soft sm:w-auto"
                >
                  Talk to the team
                  <ArrowRight
                    className="size-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <FaqExplorer items={items} />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

