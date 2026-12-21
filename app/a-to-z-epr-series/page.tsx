import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { publicationsSchema } from "@/lib/schema";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumb, Eyebrow } from "@/components/service/HubPage";
import { Container } from "@/components/ui/Container";
import { LiteYouTube } from "@/components/ui/LiteYouTube";
import { Reveal } from "@/components/ui/Reveal";
import { consultationHref } from "@/lib/navigation";

export const metadata: Metadata = {
  title: "A to Z EPR Series | ARKCA Corporate",
  description: "ARKCA's video series on Extended Producer Responsibility (EPR), from the basics to compliance.",
  alternates: { canonical: "/a-to-z-epr-series/" },
};

/**
 * The live page is a grid of 24 YouTube videos, in this order. It gives no titles or
 * descriptions, so videos are labelled by number. Add a title per video when the client supplies them.
 * `short: true` marks YouTube Shorts (vertical).
 */
const videos: { id: string; short: boolean }[] = [
  { id: "rDfrMSCDImY", short: true },
  { id: "mAPhlu8dFqs", short: true },
  { id: "erCUpAIzo24", short: true },
  { id: "2wSTi_PuTIA", short: false },
  { id: "MlulyqnPo7Q", short: true },
  { id: "uuB4S6lQbiM", short: true },
  { id: "30hXhmCGVZ4", short: true },
  { id: "hbZo23SZUY0", short: true },
  { id: "-_wF6Nx8foQ", short: true },
  { id: "CB1fmovLCJA", short: false },
  { id: "gZ-lth55AzY", short: true },
  { id: "Ss-pDx-Fj5Y", short: true },
  { id: "Hqct9X67Y60", short: true },
  { id: "lhCuJDDczYc", short: true },
  { id: "xiFPePU4D-U", short: true },
  { id: "PsI1rd0Ui88", short: true },
  { id: "CY1W7U48I_4", short: true },
  { id: "DnwKl2vHeos", short: true },
  { id: "gFJ-AoVSJEw", short: true },
  { id: "xdeT1x3ThT0", short: true },
  { id: "NTfE1ftHAdo", short: true },
  { id: "m19GTrzDfAc", short: true },
  { id: "y4UwHDZzFNM", short: false },
  { id: "ctHPsjEAH2o", short: false },
];

export default function EprSeriesPage() {
  return (
    <main id="content" className="bg-canvas">
      <JsonLd data={publicationsSchema()} />
      <section aria-labelledby="series-title" className="py-12 md:py-20">
        <Container>
          <Breadcrumb trail={[{ label: "Home", href: "/" }, { label: "A to Z EPR Series" }]} />
          <Reveal>
            <div className="mt-8 max-w-3xl">
              <Eyebrow>Publications</Eyebrow>
              <h1
                id="series-title"
                className="font-display mt-5 text-balance text-[1.8rem] font-bold leading-[1.05] tracking-[-0.035em] text-brand sm:text-5xl lg:text-[3.25rem]"
              >
                A to Z EPR Series
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-ink-2 md:text-lg md:leading-8">
                Short videos from ARKCA on Extended Producer Responsibility. Press play on any video to
                watch it here.
              </p>
            </div>
          </Reveal>

          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 md:mt-12">
            {videos.map((v, i) => (
              <li key={v.id}>
                <LiteYouTube id={v.id} short={v.short} title={`A to Z EPR Series, video ${i + 1}`} />
                <p className="mt-2 text-sm font-medium text-ink-3">{`Video ${i + 1}`}</p>
              </li>
            ))}
          </ul>

          <div className="mt-12 flex flex-col items-start gap-4 rounded-[1.75rem] border border-line-2 bg-white p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <p className="font-display text-xl font-bold tracking-[-0.02em] text-brand">
              Questions about EPR for your business?
            </p>
            <Link
              href={consultationHref}
              className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-[4px] bg-brand px-7 text-[15px] font-semibold !text-white no-underline transition-colors hover:bg-brand-deep"
            >
              Book a consultation
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
        </Container>
      </section>
    </main>
  );
}
