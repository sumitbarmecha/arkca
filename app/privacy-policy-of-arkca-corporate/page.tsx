import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy | ARKCA Corporate Solutions Pvt. Ltd.",
  description:
    "How ARKCA Corporate Solutions Private Limited collects, uses, stores and protects user information.",
  alternates: { canonical: "/privacy-policy-of-arkca-corporate/" },
};

/**
 * Wording follows the live policy; only spelling and punctuation are tidied.
 * Have the client's counsel confirm before launch.
 */
const intro = [
  "This Privacy Policy is issued by Arkca Corporate Solutions Private Limited under the provisions of the Companies Act 2013. It is an active private company, CIN U74999DL2021PTC378585, with its registered office at Unit No. 501, Netaji Subhas Place, Plot No. B-2, 3, 4, Wazirpur District Centre, New Delhi, West Delhi, Delhi – 110034.",
  "We follow policies and procedures for the use and disclosure of users' information when they use ARKCA ONE products, services and related mobile software applications. We are committed to keeping that information confidential and to being transparent about how it is used.",
  "Please read this Privacy Policy before using ARKCA's services or submitting any personal information. By using ARKCA's services, the user is deemed to consent expressly to the terms and conditions described in this Privacy Policy.",
];

const sections: LegalSection[] = [
  {
    heading: "Other applicable terms",
    paragraphs: [
      "This Privacy Policy is part of the Terms of Service. Users can view them on ARKCA's services or ARKCA ONE products at https://arkcacorporate.com/terms-conditions.",
    ],
  },
  {
    heading: "Policy changes",
    paragraphs: [
      "ARKCA Corporate may change this Privacy Policy from time to time without prior notice. The changes apply to information and activities from then on. Users should review the policy before using ARKCA's services, to understand how their personal information will be used.",
    ],
  },
  {
    heading: "Links to other websites",
    paragraphs: [
      "ARKCA ONE, a product started by the business, may contain links to other websites. This Privacy Policy covers the user information collected from ARKCA ONE, but not personal information that users give to other websites they visit. We advise users to read the privacy policies of those websites. Users acknowledge that ARKCA has no control over websites accessed through its services.",
    ],
  },
  {
    heading: "Competency to contract",
    paragraphs: [
      "This Privacy Policy states that users must be at least 18 years old to be competent to contract. Users who register through an authorised representative may act for a legal entity where the user is authorised to do so under applicable laws, and must follow the terms and conditions.",
    ],
  },
  {
    heading: "Collection of information",
    paragraphs: ["ARKCA Corporate collects user information to deliver its services. This mainly includes:"],
    bullets: [
      "Information given by users: name, photo, postal address, phone number, email address, location details, identification proof, financial information or any other valid document.",
      "Information collected about a user: technical information such as IP address, time zone settings, login information, operating system, browser details and similar insights.",
      "Information received from other sources: ARKCA may receive information from users or third parties such as analytics providers, advertising networks and search information providers.",
    ],
  },
  {
    heading: "Use of user information",
    paragraphs: ["ARKCA uses information from its partners and service providers for purposes such as:"],
    bullets: [
      "Handling users' requests and providing services.",
      "Research and analytics to improve and deliver services with security and service quality.",
      "Sharing updates, and terms and conditions, for similar products and services.",
      "Supporting business analytics, data collection and strategic development for partners.",
      "Investigating claims, complaints and disputes.",
      "Responding to queries or feedback submitted by users.",
      "Conducting audits and keeping records.",
      "Complying with applicable laws and Government authorities.",
      "Selective offers and promotions.",
      "Personalising the experience to improve it for the user, based on the website or application.",
    ],
  },
  {
    heading: "Storage of user information",
    paragraphs: [
      "ARKCA stores and transfers user information in line with applicable laws, such as the Information Technology Act 2000 and the Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011. By using ARKCA's services, users agree and consent to the collection and storage of their information accordingly.",
    ],
  },
  {
    heading: "Disclosure of user information",
    paragraphs: [
      "User information may be stored or transferred outside India, including to government authorities, ARKCA affiliates, third parties, and potential buyers or analytics providers, where applicable laws permit.",
    ],
  },
  {
    heading: "Information security",
    paragraphs: [
      "ARKCA uses encryption, access control and standard security measures to protect user information. Even so, it cannot guarantee security against breaches, data loss or unauthorised access, and users share data at their own risk.",
    ],
  },
  {
    heading: "Retention of user information",
    paragraphs: [
      "ARKCA may, at its discretion, retain user information for as long as the user remains active, and this can vary depending on applicable laws or agreements. The business is not responsible for the destruction of any user information after termination or closure of the user's account.",
    ],
  },
  {
    heading: "Cookie policy",
    paragraphs: [
      "ARKCA's cookie policy is meant to improve how well applications and sites respond for users. The company may use electronic tools or cookies to collect information. Information a user has previously provided may be stored in a cookie.",
    ],
  },
  {
    heading: "Local storage policy",
    paragraphs: [
      "To provide ARKCA's services, information may be stored on users' local devices, with the user's consent to local storage.",
    ],
  },
  {
    heading: "Contact details",
    paragraphs: [
      "If a user has any queries or concerns about the user information they provided, in line with the Information Technology Act 2000 and the Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011, please contact +91 9316631170.",
    ],
  },
  {
    heading: "Updates to this Privacy Policy",
    paragraphs: [
      "ARKCA reserves the right to add to, change, update or modify this Privacy Policy at any time. The latest version will be available on this page.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return <LegalPage path="/privacy-policy-of-arkca-corporate/" description={metadata.description as string} title="Privacy Policy" eyebrow="Legal" intro={intro} sections={sections} />;
}
