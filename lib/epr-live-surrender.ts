import type { LiveTask } from "@/lib/epr-live";

/**
 * Shared surrender page copy. The five live surrender pages use the same text with the stream
 * name swapped in, and several still say "plastic" by mistake. This rebuilds it once, per stream.
 */
export function surrenderTask(opts: {
  /** e.g. "used oil" */
  name: string;
  /** What the business stops doing, e.g. "making, importing or selling lubricants". */
  activity: string;
  /** What the guidance step refers to, e.g. "the CPCB guidelines for used oil". */
  guidance: string;
  /** What records are checked, e.g. "the used oil categories you handled". */
  categories: string;
}): LiveTask {
  const { name, activity, guidance, categories } = opts;
  return {
    heading: `EPR Surrender for ${cap(name)}`,
    intro: `EPR surrender is for producers, importers and brand owners (PIBOs) who plan to surrender their EPR ${name} registration to CPCB.`,
    lead: {
      title: `Not sure how to surrender your EPR ${name} registration?`,
      sub: "Talk to us and we will take you through the surrender process step by step.",
      text: "ARKCA Corporate offers EPR consultation that simplifies surrendering your registration. Our team helps you to:",
      bullets: [
        `Complete the EPR ${name} surrender form correctly`,
        "Gather the documents required to surrender the registration",
        "Submit the form and documents along with the surrender confirmation",
      ],
    },
    whyTitle: "What is EPR surrender all about?",
    why: [
      { title: `Discontinuation of ${name} operations`, text: `When a company stops ${activity}, it no longer needs to hold an EPR registration.` },
      { title: "Transfer of business ownership", text: "If the business changes hands, the existing registration may need to be surrendered so the new entity can apply afresh with the Central Pollution Control Board." },
      { title: "Environmental compliance penalties", text: "Environmental Compensation (EC) penalties can sometimes push a company to surrender its registration while it puts corrective compliance in place." },
    ],
    howTitle: `How to start the EPR ${name} surrender process`,
    how: [
      { title: "Know the rules", text: "Understand the waste management rules and amendments that apply to your registration before you begin." },
      { title: "Read your terms and conditions", text: "Go through the terms attached to your EPR certificate so every compliance obligation is clear." },
      { title: "Prepare your documents", text: `Check your compliance records, including EPR payment receipts, target fulfilment and details of ${categories}.` },
      { title: "Verify business details", text: "Have your business address, registration number, certificate number and original issue date ready and correct." },
      { title: "Identify the correct form", text: "Pick the right surrender form for cancelling the registration and complete every section accurately to avoid delay or rejection." },
      { title: "Submit to CPCB", text: "Send the completed CPCB form with the supporting documents for verification by the Central Pollution Control Board." },
    ],
    helpTitle: `How ARKCA helps with EPR ${name} surrender`,
    helpIntro:
      "A surrender needs proper documents, a compliance check and an accurate submission through the CPCB system. Errors or missing records can delay it or lead to rejection. ARKCA Corporate Solutions supports you from start to finish.",
    help: [
      { title: "Regulatory guidance", text: `We explain ${guidance} that apply before you start.` },
      { title: "Compliance record verification", text: "We review your past compliance records, recycling targets and payment receipts to confirm your obligations are met." },
      { title: "Document preparation", text: "We compile and organise certificate details, business registration information, compliance records and supporting declarations." },
      { title: "Correct form and filing", text: "We make sure the right CPCB surrender form is chosen and filled in accurately." },
      { title: "Submission and follow-up", text: "We help you submit the application and coordinate with the authorities, where needed, until you receive confirmation." },
      { title: "End-to-end support", text: "From the first consultation to the final confirmation, we handle the process efficiently and in line with the rules." },
    ],
    documentsTitle: `What documents are needed for EPR ${name} surrender?`,
    documents: [
      "EPR registration certificate",
      "Application for surrender",
      "Undertaking letter",
      "Sales data (till closure date)",
      "Compliance report",
      "Credit balance statement",
      "Board resolution",
      "Authorised signatory ID proof",
    ],
  };
}

function cap(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}
