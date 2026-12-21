import type { LicenceService, ServiceGroup } from "@/lib/licences";

type Tuple = [string, string];

export type Input = {
  slug: string;
  name: string;
  h1: string;
  metaTitle: string;
  description: string;
  lead: string;
  keywords: string[];
  whatHeading?: string;
  whatIs: string[];
  whyTitle?: string;
  why: Tuple[];
  documentsIntro?: string;
  documents?: string[];
  group?: ServiceGroup;
  faqs: Tuple[];
  imageAlt: string;
};

export function mk(i: Input): LicenceService {
  return {
    slug: i.slug,
    name: i.name,
    h1: i.h1,
    metaTitle: i.metaTitle,
    description: i.description,
    lead: i.lead,
    keywords: i.keywords,
    image: { src: `/images/licences/${i.slug}.jpg`, alt: i.imageAlt },
    whatIs: { heading: i.whatHeading ?? `What is ${i.name}?`, paragraphs: i.whatIs },
    whyTitle: i.whyTitle ?? `Why ${i.name} matters`,
    why: i.why.map(([title, text]) => ({ title, text })),
    documentsIntro: i.documentsIntro ?? `These documents are generally required for ${i.name}:`,
    documents: i.documents ?? [],
    group: i.group,
    faqs: i.faqs.map(([question, answer]) => ({ question, answer })),
  };
}
