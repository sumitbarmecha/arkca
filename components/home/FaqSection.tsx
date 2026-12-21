import { FaqBlock } from "@/components/home/FaqBlock";
import { FaqExplorer, type FaqEntry } from "@/components/home/FaqExplorer";


import { consultationHref } from "@/lib/navigation";

/**
 * Home FAQ. Answers are deliberately general: no fees, timelines or legal
 * guarantees, because none of those are confirmed. Replace with the approved
 * FAQ content when the client supplies it.
 */
const faqs: FaqEntry[] = [
  {
    topic: "Basics",
    question: "How do I know which registrations my business needs?",
    answer:
      "It depends on what you make, import or sell, and on the role your business plays. Tell us about your products and activities in a consultation and we will map the registrations, licences and filings that apply, and the order to handle them in.",
    link: { label: "Book a consultation", href: consultationHref },
  },
  {
    topic: "Basics",
    question: "What is EPR and who has to comply?",
    answer:
      "Extended Producer Responsibility makes the businesses that place certain products on the Indian market responsible for how their waste is handled. Producers, importers and brand owners are the usual starting point, and the rules differ by waste stream such as plastic, e-waste, batteries, tyres and used oil.",
    link: { label: "Explore EPR services", href: "/service/epr/" },
  },
  {
    topic: "Basics",
    question: "Does ARKCA only handle EPR?",
    answer:
      "No. EPR is where many clients start, but the same team also handles product licences and certifications, company setup and the registrations that follow it, and import and customs filings.",
    link: { label: "Explore licences and certifications", href: "/service/certification-and-compliances/" },
  },
  {
    topic: "Process",
    question: "How does the process work?",
    answer:
      "We start with a 30-minute consultation, then map what applies to your business. You receive a document checklist, we review the paperwork and submit the application on the official portal, and we keep renewals and annual filings on your calendar afterwards.",
  },
  {
    topic: "Process",
    question: "How long will my registration take?",
    answer:
      "Timelines depend on the registration, the authority involved and how complete your documents are, so we do not quote a single number for everything. After we review your case we can tell you what to expect for that specific registration.",
  },
  {
    topic: "Process",
    question: "What happens after I am registered?",
    answer:
      "Many registrations come with ongoing duties such as annual returns and renewals, and authorities sometimes change deadlines or portal requirements. We track these so a filing date does not catch you by surprise.",
  },
  {
    topic: "Process",
    question: "Which documents will I need to prepare?",
    answer:
      "The list depends on the registration. Common examples are business and tax records, purchase and sales invoices, and product details. You get a checklist for your specific case before anything is filed.",
  },
];

export function FaqSection() {
  return <FaqBlock items={faqs} />;
}

/** Exposed so the home page can emit matching FAQPage JSON-LD. */
export const homeFaqs = faqs;
