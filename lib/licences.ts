import type { FaqEntry } from "@/components/home/FaqExplorer";
import { moreLicences } from "@/lib/licences-more";
import { consultationHref } from "@/lib/navigation";

/**
 * Licences and certifications (/service/certification-and-compliances/<slug>/).
 * One data object per service, rendered by components/service/LicencePage.tsx.
 * Copy is rephrased from the live page, keywords kept, nothing invented
 * (no fees, timelines or counters unless the live page states them).
 */

export type LicenceService = {
  slug: string;
  /** Short name for breadcrumb and eyebrow. */
  name: string;
  h1: string;
  metaTitle: string;
  description: string;
  lead: string;
  /** Keyword chips shown on the hero card. */
  keywords: string[];
  image: { src: string; alt: string };
  whatIs: { heading: string; paragraphs: string[] };
  whyTitle: string;
  why: { title: string; text: string }[];
  documentsIntro: string;
  /** Empty when the live page lists none (the documents FAQ is then skipped). */
  documents: string[];
  /** Defaults to licences. "business" uses the business-setup breadcrumb and base path. */
  group?: ServiceGroup;
  /** Live-page FAQs, rephrased. Documents FAQ is added first automatically. */
  faqs: { question: string; answer: string }[];
};

export const licenceBase = "/service/certification-and-compliances";
export const businessBase = "/service/business-setup-certifications";
export const customsBase = "/service/other-certification-services";
export const freightBase = "/service/other-services";

export type ServiceGroup = "business" | "customs" | "freight";

/** Breadcrumb and eyebrow wording per group. Licences is the default. */
export function groupInfo(g?: ServiceGroup) {
  switch (g) {
    case "business":
      return { label: "Business Setup", base: businessBase, eyebrow: "Business setup" };
    case "customs":
      return { label: "Customs & DGFT", base: customsBase, eyebrow: "Import and customs" };
    case "freight":
      return { label: "Freight & Authorisations", base: freightBase, eyebrow: "Freight and authorisations" };
    default:
      return { label: "Licences & Certifications", base: licenceBase, eyebrow: "Licences" };
  }
}

const capexil: LicenceService[] = [
  {
    slug: "capexil",
    name: "CAPEXIL",
    h1: "CAPEXIL Registration and RCMC Certificate",
    metaTitle: "CAPEXIL Registration & RCMC Certificate in India | ARKCA Corporate",
    description:
      "ARKCA helps chemical and allied-product exporters with CAPEXIL registration and the RCMC certificate: documents, application and follow-up.",
    lead: "CAPEXIL membership and its RCMC (Registration-Cum-Membership Certificate) connect chemical and allied-product exporters with export benefits under India's Foreign Trade Policy. ARKCA helps you apply with the right documents.",
    keywords: ["CAPEXIL", "RCMC", "Foreign Trade Policy", "DGFT", "Export promotion"],
    image: {
      src: "/images/licences/capexil.jpg",
      alt: "Chemical drums and shipping containers at a port terminal at sunset",
    },
    whatIs: {
      heading: "What is CAPEXIL?",
      paragraphs: [
        "CAPEXIL, the Chemicals & Allied Products Export Promotion Council, is an autonomous body under India's Ministry of Commerce that supports exporters of chemicals and allied products.",
        "Exporters in its product panels typically hold CAPEXIL registration to claim fiscal incentives, duty exemptions and concessions under the Foreign Trade Policy (FTP) administered by the Directorate General of Foreign Trade (DGFT).",
      ],
    },
    whyTitle: "Why CAPEXIL registration matters",
    why: [
      { title: "Export recognition", text: "Establishes your business as an exporter of products covered by CAPEXIL." },
      {
        title: "Export promotion support",
        text: "Eligible exporters can join CAPEXIL's trade promotion activities, buyer-seller meets, exhibitions and market opportunities.",
      },
      {
        title: "RCMC",
        text: "CAPEXIL can issue an RCMC, which may be needed to claim certain benefits under India's foreign trade framework.",
      },
      { title: "Global market access", text: "Helps you connect with international buyers and explore new markets." },
    ],
    documentsIntro: "These documents are generally required for CAPEXIL registration and RCMC:",
    documents: [
      "PAN card of the business entity",
      "Memorandum of Association (MoA)",
      "Articles of Association (AoA)",
      "Import Export Code (IEC) certificate",
      "GST registration certificate",
      "Bank certificate or cancelled cheque",
      "Application form of the export promotion council",
      "Authorisation letter, if applicable",
      "Self-declaration of not being blacklisted by any government authority",
    ],
    faqs: [
      {
        question: "Who needs CAPEXIL registration?",
        answer:
          "Exporters dealing in products covered by CAPEXIL's product panels may need CAPEXIL membership and an RCMC for export-related benefits and requirements.",
      },
      {
        question: "What products does CAPEXIL cover?",
        answer:
          "A wide range, including chemicals, minerals, construction materials, processed foods, paper, plastics and other allied products.",
      },
      {
        question: "What benefits do exporters get from CAPEXIL membership?",
        answer:
          "Members can access trade leads, buyer-seller meets, market information, trade promotion activities and export support.",
      },
      {
        question: "How long does CAPEXIL RCMC registration take?",
        answer:
          "It depends on how complete your documents are and on CAPEXIL's verification process, so timelines can vary.",
      },
    ],
  },
];

/** In live-menu order. The other 19 live in lib/licences-more.ts. */
export const licenceServices: LicenceService[] = [...capexil, ...moreLicences];

export function getLicence(slug: string) {
  return licenceServices.find((s) => s.slug === slug);
}

export function licenceFaqs(s: LicenceService): FaqEntry[] {
  return [
    ...(s.documents.length
      ? [
          {
            topic: "Documents",
            question: `What documents are needed for ${s.name}?`,
            answer: s.documentsIntro,
            list: s.documents,
          },
        ]
      : []),
    ...s.faqs.map((f) => ({ topic: "About", question: f.question, answer: f.answer })),
    {
      topic: "Getting started",
      question: `Can ARKCA help with ${s.name}?`,
      answer: "Yes. Book a consultation and the team will guide you through the documents and the application.",
      link: { label: "Book a consultation", href: consultationHref },
    },
  ].slice(0, 9);
}
