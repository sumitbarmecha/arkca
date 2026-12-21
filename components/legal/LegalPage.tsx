import { JsonLd } from "@/components/seo/JsonLd";
import { infoPageGraph } from "@/lib/schema";
import { Breadcrumb, Eyebrow } from "@/components/service/HubPage";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export type LegalSection = {
  heading: string;
  /** Plain paragraphs. */
  paragraphs?: string[];
  /** Bullet points shown after the paragraphs. */
  bullets?: string[];
};

/** Shared layout for the privacy policy and terms pages. */
export function LegalPage({
  path,
  description,
  title,
  eyebrow,
  intro,
  sections,
}: {
  path: string;
  description: string;
  title: string;
  eyebrow: string;
  intro?: string[];
  sections: LegalSection[];
}) {
  return (
    <main id="content" className="bg-canvas">
      <JsonLd data={infoPageGraph({ path, name: title, description, trailName: title })} />
      <section aria-labelledby="legal-title" className="py-12 md:py-20">
        <Container>
          <Breadcrumb trail={[{ label: "Home", href: "/" }, { label: title }]} />
          <Reveal>
            <div className="mt-8 max-w-3xl">
              <Eyebrow>{eyebrow}</Eyebrow>
              <h1
                id="legal-title"
                className="font-display mt-5 text-balance text-[1.8rem] font-bold leading-[1.05] tracking-[-0.035em] text-brand sm:text-5xl"
              >
                {title}
              </h1>
            </div>
          </Reveal>

          <div className="mt-10 max-w-3xl rounded-[1.75rem] border border-line-2 bg-white p-6 sm:p-10">
            {intro?.length ? (
              <div className="space-y-4 text-base leading-8 text-ink-3">
                {intro.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            ) : null}
            <div className={intro?.length ? "mt-10 space-y-10" : "space-y-10"}>
              {sections.map((s) => (
                <section key={s.heading}>
                  <h2 className="font-display text-xl font-bold tracking-[-0.02em] text-brand sm:text-2xl">
                    {s.heading}
                  </h2>
                  <div className="mt-3 space-y-4 text-base leading-8 text-ink-3">
                    {s.paragraphs?.map((p) => <p key={p}>{p}</p>)}
                    {s.bullets ? (
                      <ul className="space-y-2">
                        {s.bullets.map((b) => (
                          <li key={b} className="flex gap-3">
                            <span aria-hidden className="mt-3 size-1.5 shrink-0 rounded-full bg-accent" />
                            {b}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
