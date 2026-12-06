import type { FaqEntry } from "@/components/home/FaqExplorer";
import { consultationHref } from "@/lib/navigation";

/**
 * SSO Registration Services (/sso-common-epr-portal/).
 * Source: arkcacorporate.com/sso-common-epr-portal/, rephrased with keywords kept
 * (SSO, Single Sign-On, common EPR portal, CPCB, PIBO, ETP). The live page has no fees,
 * timelines or process steps for ARKCA, so none are added here.
 */

export const sso = {
  path: "/sso-common-epr-portal/",
  metaTitle: "SSO Registration for the Common EPR Portal | ARKCA Corporate",
  description:
    "ARKCA helps producers, importers, brand owners and recyclers with Single Sign-On (SSO) registration on the CPCB common EPR portal, including linking existing EPR accounts.",
  h1: "SSO Registration Services",
  lead: "Single Sign-On (SSO), also called the common EPR portal login, is CPCB's one-login access to the EPR portals. ARKCA helps PIBOs, recyclers and PROs register on it and link their existing EPR accounts.",
  facts: [
    ["Common portal", "epr.cpcb.gov.in"],
    ["Applies to", "PIBOs, recyclers and PROs"],
    ["Certificate trading", "ETP (etp.cpcb.gov.in), from April 2026"],
  ] as const,
  image: { src: "/images/epr/sso.jpg", alt: "Laptop showing a secure single sign-on screen with a key and shield" },
  whatIs: {
    heading: "What is SSO, or Single Sign-On?",
    paragraphs: [
      "Single Sign-On (SSO), commonly called the common EPR portal login, lets a PIBO log in once, with one set of credentials, and reach several EPR certification and compliance portals, applications and services without entering passwords again.",
      "CPCB introduced it to bring the EPR portals together and to protect PIBOs from the friction of managing many separate logins.",
    ],
  },
  updatesTitle: "What CPCB has changed",
  updates: [
    {
      title: "Common EPR SSO portal launched",
      text: "CPCB activated a centralised SSO login at epr.cpcb.gov.in. It replaces the separate portals for Plastic, E-Waste, Battery, Tyre and Used Oil EPR.",
    },
    {
      title: "Migration is mandatory",
      text: "PIBOs, recyclers and PROs must register on the common SSO and link their existing EPR accounts to keep accessing EPR services.",
    },
    {
      title: "ETP integration from April 2026",
      text: "EPR certificate trading (generation, transfer, purchase and utilisation) happens only on the EPR Transaction Portal (ETP) at etp.cpcb.gov.in, using SSO credentials.",
    },
  ],
  benefitsTitle: "Why SSO matters",
  benefits: [
    { title: "Convenience", text: "One username and one password to remember." },
    { title: "Security", text: "Cuts password fatigue and risky habits such as reusing weak passwords." },
    { title: "Centralised control", text: "IT teams manage access, enforce policies such as MFA, and revoke sessions from one place." },
  ],
  documents: [
    "PAN card of the company",
    "CIN (Certificate of Incorporation) or registration proof",
    "GST certificate, with details of every state and UT where the PIBO operates",
    "IEC certificate (importers only)",
    "PAN of the authorised signatory",
    "Authorised person's mobile number, email and date of birth",
  ],
};

export function ssoFaqs(): FaqEntry[] {
  return [
    {
      topic: "Getting started",
      question: "What documents are needed for SSO registration?",
      answer:
        "For PIBOs (producers, importers and brand owners) registering on the CPCB common EPR SSO portal, these are typically required:",
      list: sso.documents,
    },
    {
      topic: "About SSO",
      question: "What is the common EPR portal login?",
      answer:
        "It is CPCB's Single Sign-On: one set of credentials that gives access to multiple EPR portals and services, so you do not log in separately to each.",
    },
    {
      topic: "About SSO",
      question: "Who has to register on the common SSO?",
      answer:
        "All PIBOs, recyclers and PROs must register on the common SSO and link their existing EPR accounts to continue using EPR services.",
    },
    {
      topic: "About SSO",
      question: "Does SSO replace the separate EPR portals?",
      answer:
        "CPCB's common SSO login at epr.cpcb.gov.in replaces the separate portals for Plastic, E-Waste, Battery, Tyre and Used Oil EPR.",
    },
    {
      topic: "About SSO",
      question: "Where are EPR certificates traded now?",
      answer:
        "From April 2026, certificate generation, transfer, purchase and utilisation are available only on the EPR Transaction Portal (ETP) at etp.cpcb.gov.in, using your SSO credentials.",
    },
    {
      topic: "About SSO",
      question: "What are the benefits of SSO?",
      answer:
        "Convenience (one login), security (fewer weak or reused passwords) and centralised control for IT teams, who can manage access, enforce MFA and revoke sessions in one place.",
    },
    {
      topic: "Getting started",
      question: "Can ARKCA help with my SSO registration?",
      answer: "Yes. Book a consultation and we will take you through registering and linking your existing EPR accounts.",
      link: { label: "Book a consultation", href: consultationHref },
    },
    {
      topic: "Getting started",
      question: "Can you also handle my EPR registrations and returns?",
      answer: "Yes. Once you are on SSO, one team can look after your EPR streams, from registration to annual returns.",
      link: { label: "See all EPR services", href: "/service/epr/" },
    },
  ];
}
