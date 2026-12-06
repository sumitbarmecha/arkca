import type { FaqEntry } from "@/components/home/FaqExplorer";
import type { EprStream } from "@/lib/epr";
import { taskHref } from "@/lib/epr";
import type { Hub } from "@/lib/hubs";
import { consultationHref } from "@/lib/navigation";

/** Keep every FAQ list short: 7 to 9 questions. */
const MAX_FAQS = 9;

const book = { label: "Book a consultation", href: consultationHref };

/**
 * Extra FAQs for EPR stream pages, appended after the stream's own questions.
 * No fees, timelines or legal guarantees: none of those are confirmed.
 */
export function streamFaqs(stream: EprStream): FaqEntry[] {
  const n = stream.name.toLowerCase();
  const own: FaqEntry[] = stream.faqs.map((f) => ({ ...f, topic: "About this stream" }));

  const extras: FaqEntry[] = [
    {
      topic: "About this stream",
      question: `What is EPR for ${n} in simple words?`,
      answer: `Extended Producer Responsibility makes the businesses that place ${n} related products on the Indian market responsible for how the resulting waste is collected and processed. The ${stream.rules} set out how.`,
    },
    {
      topic: "About this stream",
      question: `Which authority regulates ${n} EPR?`,
      answer: `${stream.authority}. Applications, returns and certificates are handled on their official portal, and we work on it for you.`,
    },
    {
      topic: "Getting started",
      question: `How do I start ${n} EPR registration with ARKCA?`,
      answer: "Book a short consultation. We confirm whether you are covered, give you a document checklist, and take the application forward from there.",
      link: book,
    },
    {
      topic: "Getting started",
      question: "Can ARKCA handle more than one EPR stream for my business?",
      answer: "Yes. Many clients have more than one stream, for example plastic packaging and e-waste. One team can manage all of them so deadlines and records stay in one place.",
      link: { label: "See all EPR services", href: "/service/epr/" },
    },
    {
      topic: "Ongoing duties",
      question: "What do I need to do every year?",
      answer: "Typically you meet an annual target and file a return on the official portal. The details depend on your category. We keep a filing calendar for you.",
    },
    {
      topic: "Ongoing duties",
      question: "What if my business changes after registering?",
      answer: "Changes such as a new product category, a new entity or closure usually need an amendment or surrender on the portal. Tell us early and we will confirm the route.",
    },
  ];

  if (stream.tasks) {
    extras.push(
      {
        topic: "Ongoing duties",
        question: `Where can I read about ${n} compliance in detail?`,
        answer: "Each stage has its own page covering what it involves, how we handle it and the questions people ask.",
        link: { label: "Open the compliance page", href: taskHref(stream, "compliance") },
      },
      {
        topic: "Ongoing duties",
        question: `Do you help with ${n} credit transfers?`,
        answer: "Yes. We help work out how many credits you need, find eligible counterparties and complete the transfer on the portal.",
        link: { label: "Open the credit transfer page", href: taskHref(stream, "credit-transfer") },
      },
    );
  }

  const docs: FaqEntry[] =  !stream.tasks && stream.documents?.length
    ? [{ topic: "Getting started", question: `What documents are needed for EPR for ${n}?`, answer: "The following documents are generally required:", list: stream.documents }]
    : [];
  return [...docs, ...own, ...extras].slice(0, MAX_FAQS);
}

/** Extra FAQs for hub pages (EPR, certificates, business setup, import and customs). */
export function hubFaqs(hub: Hub): FaqEntry[] {
  const name = hub.name.toLowerCase();
  const own: FaqEntry[] = hub.faqs.map((f) => ({ ...f, topic: "About the service" }));
  const extras: FaqEntry[] = [
    {
      topic: "Getting started",
      question: `Where do I start with ${name}?`,
      answer: "Book a 30-minute consultation. Tell us what your business does and we map the registrations that apply, and the order to handle them in.",
      link: book,
    },
    {
      topic: "Getting started",
      question: "Not sure which service I need?",
      answer: "That is the most common starting point. Describe your products or activities and we tell you what applies, what does not, and what can wait.",
      link: book,
    },
    {
      topic: "Process",
      question: "Will I get a document checklist before you file anything?",
      answer: "Yes. Every engagement starts with a checklist for your specific case, and we review each document before submission.",
    },
    {
      topic: "Process",
      question: "Can you manage renewals and annual filings too?",
      answer: "Yes. We keep renewals and annual filings on a calendar so a deadline does not catch you by surprise.",
    },
    {
      topic: "Working with ARKCA",
      question: "Can one team handle several services together?",
      answer: "Yes. EPR, certificates, company setup and import and customs work often overlap, so it helps to have a single team keeping them aligned.",
    },
  ];
  return [...own, ...extras].slice(0, MAX_FAQS);
}


