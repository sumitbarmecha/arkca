import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Terms and Conditions | ARKCA Corporate",
  description: "The terms and conditions for using the ARKCA Corporate website, www.arkcacorporate.com.",
  alternates: { canonical: "/terms-and-conditions/" },
};

/**
 * Wording follows the live terms; only spelling and punctuation are tidied.
 * The live page names Singapore as the governing law and jurisdiction. Kept as published,
 * but the client should confirm it is intended.
 */
const sections: LegalSection[] = [
  {
    heading: "Acceptance of terms",
    paragraphs: [
      'By accessing the content of www.arkcacorporate.com ("the Website") you agree to be bound by the terms and conditions set out here and you accept our privacy policy.',
      "If you object to any of the terms and conditions in this agreement, you should not use any of the products or services on the Website and should leave immediately.",
      "You agree not to use the Website for illegal purposes, and to respect all applicable laws and regulations. You agree not to use the Website in a way that may impair its performance, corrupt its content or otherwise reduce its overall functionality.",
      "You also agree not to compromise the security of the Website or try to gain access to secured areas or sensitive information.",
      "You agree to be fully responsible for any claim, expense, liability, loss or cost, including legal fees, that we incur as a result of any breach of the terms and conditions in this agreement.",
    ],
  },
  {
    heading: "Modification",
    paragraphs: [
      "Arkca Corporate reserves the right to change any part of this agreement without notice, and your use of the Website is deemed acceptance of the agreement. We advise users to check the Terms and Conditions regularly.",
      "Arkca Corporate has complete discretion to modify or remove any part of this site without warning or liability arising from such action.",
    ],
  },
  {
    heading: "Limitation of liability",
    paragraphs: [
      "Arkca Corporate will under no circumstances be liable for indirect, special or consequential damages, including any loss of business, revenue, profits or data, in relation to your use of the Website.",
      "Nothing in this agreement excludes any liability for death or personal injury arising from the negligence of Arkca Corporate, its employees or agents.",
    ],
  },
  {
    heading: "Copyright",
    paragraphs: [
      "All intellectual property of Arkca Corporate, such as trademarks, trade names, patents, registered designs and any other automatic intellectual property rights derived from the aesthetics or functionality of the Website, remains the property of Arkca Corporate.",
      "By using the Website you agree to respect the intellectual property rights of Arkca Corporate and not to copy, download, transmit, reproduce, print or exploit for commercial purposes any material on the Website.",
    ],
  },
  {
    heading: "Disclaimers",
    paragraphs: [
      "The information is provided on the understanding that the Website is not giving advice, and it should not be relied on wholly when making any related decision.",
      'The information on the Website is provided "as is", with no warranties, express or implied, about the accuracy, fitness for purpose, compatibility or security of any component of the Website.',
      "We do not guarantee uninterrupted availability of the Website and cannot represent that using it will be error free.",
    ],
  },
  {
    heading: "Third parties",
    paragraphs: [
      "The Website may contain hyperlinks to websites operated by other parties. We do not control those websites and take no responsibility, and accept no liability, for their content. Including a link does not mean we endorse the views, statements or information on that website.",
    ],
  },
  {
    heading: "Severance",
    paragraphs: [
      "If any provision of this agreement is held to be invalid or unenforceable, that provision will be struck out and the remaining provisions will stay in force.",
    ],
  },
  {
    heading: "Governing law and jurisdiction",
    paragraphs: [
      "This agreement is governed by the laws of Singapore, and any user of the Website agrees to be bound exclusively by the jurisdiction of the Singapore courts, without reference to rules governing choice of law.",
    ],
  },
];

export default function TermsPage() {
  return <LegalPage path="/terms-and-conditions/" description={metadata.description as string} title="Terms and Conditions" eyebrow="Legal" sections={sections} />;
}
