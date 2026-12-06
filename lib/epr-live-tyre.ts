import type { LiveStream, LiveTask } from "@/lib/epr-live";
import type { TaskKey } from "@/lib/epr";

/**
 * Tyre Waste copy, based on arkcacorporate.com/service/epr/tyre-waste/ and its task pages.
 * Rephrased, keywords kept (EPR, CPCB, EPR certificates, registered tyre recyclers, retreading,
 * annual targets, environmental compensation).
 *
 * Live-site errors NOT carried over: the overview's "What is EPR?" heading says "Battery Waste
 * Management", and the Surrender page talks about "Plastic" operations, "Plastic License" and
 * "Plastic Surrender Process". The live site names no tyre-specific rules, so the surrender copy
 * refers to CPCB guidelines for waste tyres, as the overview page does.
 */

export const tyreTasks: Partial<Record<TaskKey, LiveTask>> = {
  registration: {
    heading: "EPR Registration for Tyre Waste",
    intro:
      "EPR registration for tyre waste is the official approval required for manufacturers and importers of new tyres. You submit your business details, tyre sales data and operational information on the designated portal and receive authorisation to meet your tyre waste management obligations.",
    whyTitle: "Why tyre EPR registration is needed",
    why: [
      { title: "Legal authorisation", text: "Keeps tyre manufacturing and import operations lawful under the waste tyre regulations." },
      { title: "Market access", text: "Allows uninterrupted sale and distribution of tyres in the domestic market." },
      { title: "Penalty avoidance", text: "Lowers the risk of environmental compensation and enforcement action." },
      { title: "Business credibility", text: "Strengthens your reputation with dealers, distributors and the authorities." },
      { title: "Regulatory compliance", text: "Records your business details in the official environmental database." },
      { title: "Operational continuity", text: "Prevents disruption from non-compliance notices or registration cancellation." },
      { title: "Brand reputation", text: "Shows your commitment to sustainable tyre recycling." },
      { title: "Growth support", text: "Helps you expand into new markets with the right regulatory approval." },
    ],
    documentsTitle: "What documents are needed for EPR tyre waste registration?",
    documents: [
      "Company PAN card",
      "GST registration certificate",
      "Certificate of incorporation / partnership deed",
      "Memorandum and Articles of Association",
      "Import Export Code (if importer)",
      "Authorised signatory ID proof",
      "Authorisation letter",
      "Tyre category details",
      "Sales data for the previous financial year",
      "MSME certificate (if applicable)",
      "CIN details",
      "Digital Signature Certificate",
    ],
  },
  compliance: {
    heading: "EPR Compliance for Tyre Waste",
    intro:
      "Tyre waste EPR compliance means meeting annual recycling targets based on your tyre sales volumes. It covers keeping records, working with registered tyre recyclers, filing periodic returns and updating your compliance data on the official EPR portal within the prescribed timelines.",
    whyTitle: "Why tyre EPR compliance is needed",
    why: [
      { title: "Target fulfilment", text: "Makes sure annual recycling obligations are met as the regulations require." },
      { title: "Inspection readiness", text: "Keeps the documents ready that audits and environmental inspections ask for." },
      { title: "Operational stability", text: "Helps prevent suspension or cancellation of your EPR registration." },
      { title: "Environmental responsibility", text: "Promotes proper recycling and recovery of end-of-life tyres." },
      { title: "Financial protection", text: "Reduces exposure to environmental penalties and compensation." },
      { title: "Data transparency", text: "Keeps tyre sales and recycling data accurate." },
      { title: "Stakeholder confidence", text: "Builds trust with investors, distributors and regulators." },
      { title: "Long-term compliance", text: "Keeps your operations aligned with changing tyre waste regulations." },
    ],
    documentsTitle: "What documents are needed for EPR tyre waste compliance?",
    documents: [
      "Valid EPR registration certificate",
      "Annual tyre sales data",
      "Recycling agreements with registered recyclers",
      "Recycling certificates",
      "Waste tyre processing records",
      "Purchase invoices",
      "Quarterly / annual returns",
      "Credit purchase records",
      "Audit reports (if applicable)",
    ],
  },
  "credit-transfer": {
    heading: "EPR Credit Transfer for Tyre Waste",
    intro:
      "With EPR credit transfer, producers and importers buy verified recycling credits from registered tyre recyclers to meet their annual targets. The credits represent processed waste tyres and are reflected in the official compliance system.",
    whyTitle: "Why tyre EPR credit transfer is needed",
    why: [
      { title: "Flexible compliance", text: "Gives you another efficient way to meet tyre recycling targets." },
      { title: "Shortfall management", text: "Covers gaps in your own collection and recycling." },
      { title: "Cost optimisation", text: "Reduces the investment needed for your own tyre collection system." },
      { title: "Verified recycling", text: "Confirms recycling was done by authorised and registered recyclers." },
      { title: "Digital monitoring", text: "Lets you track credit transactions transparently on the official portal." },
      { title: "Time efficiency", text: "Reduces the administrative effort of compliance management." },
      { title: "Scalable solution", text: "Suits businesses whose tyre sales volumes fluctuate." },
      { title: "Risk mitigation", text: "Helps you avoid penalties for unmet annual recycling obligations." },
    ],
    documentsTitle: "What documents are needed for EPR tyre waste credit transfer?",
    documents: [
      "EPR registration certificate",
      "Agreement with registered tyre recycler",
      "Credit transfer application",
      "Recycling certificates",
      "Invoice for credit purchase",
      "Annual sales and target calculation data",
      "Return filing details",
      "Portal transaction records",
    ],
  },
  "legal-issues": {
    heading: "EPR Legal Issues for Tyre Waste",
    intro:
      "Legal support for tyre waste EPR covers replying to show-cause notices, handling environmental compensation claims, managing compliance disputes and representing your business before the regulatory authorities in tyre waste management matters.",
    whyTitle: "Why tyre EPR legal support is needed",
    why: [
      { title: "Notice handling", text: "Gives a structured response to regulatory queries and enforcement action." },
      { title: "Penalty mitigation", text: "Helps reduce or contest environmental compensation liabilities." },
      { title: "Compliance correction", text: "Fixes documentation errors and reporting discrepancies." },
      { title: "Legal representation", text: "Supports you at hearings before the environmental authorities." },
      { title: "Business safeguard", text: "Helps prevent suspension or cancellation of your registration." },
      { title: "Risk reduction", text: "Limits long-term legal and financial exposure." },
      { title: "Documentation audit", text: "Reviews your filings against the compliance standards." },
      { title: "Regulatory guidance", text: "Explains the tyre waste management provisions accurately." },
    ],
    documentsTitle: "What documents are needed for EPR tyre waste legal issues?",
    documents: [
      "EPR registration certificate",
      "Copy of notice / order",
      "Compliance records",
      "Tyre sales and recycling data",
      "Credit transaction details",
      "Previous correspondence",
      "Company incorporation documents",
      "Authorisation letter / board resolution",
    ],
  },
  surrender: {
    heading: "EPR Surrender for Tyre Waste",
    intro:
      "EPR surrender is for producers, importers and brand owners (PIBOs) who plan to surrender their EPR tyre waste registration to CPCB.",
    lead: {
      title: "Not sure how to surrender your EPR tyre waste registration?",
      sub: "Talk to us and we will take you through the surrender process step by step.",
      text: "ARKCA Corporate offers EPR consultation that simplifies surrendering your registration. Our team helps you to:",
      bullets: [
        "Complete the EPR tyre waste surrender form correctly",
        "Gather the documents required to surrender the registration",
        "Submit the form and documents along with the surrender confirmation",
      ],
    },
    whyTitle: "What is EPR surrender all about?",
    why: [
      { title: "Discontinuation of tyre operations", text: "When a company permanently stops making, importing or selling tyres, it no longer needs an EPR registration." },
      { title: "Transfer of business ownership", text: "If the business changes hands, the existing registration may need to be surrendered so the new entity can apply afresh with the Central Pollution Control Board." },
      { title: "Environmental compliance penalties", text: "Environmental Compensation (EC) penalties can sometimes push a company to surrender its registration while it puts corrective compliance in place." },
    ],
    howTitle: "How to start the EPR tyre waste surrender process",
    how: [
      { title: "Know the rules", text: "Understand the waste management rules and amendments that apply to your registration before you begin." },
      { title: "Read your terms and conditions", text: "Go through the terms attached to your EPR certificate so every compliance obligation is clear." },
      { title: "Prepare your documents", text: "Check your compliance records, including EPR payment receipts, target fulfilment and details of the tyre categories you handled." },
      { title: "Verify business details", text: "Have your business address, registration number, certificate number and original issue date ready and correct." },
      { title: "Identify the correct form", text: "Pick the right surrender form for cancelling the registration and complete every section accurately to avoid delay or rejection." },
      { title: "Submit to CPCB", text: "Send the completed CPCB form with the supporting documents for verification by the Central Pollution Control Board." },
    ],
    helpTitle: "How ARKCA helps with EPR tyre waste surrender",
    helpIntro:
      "A surrender needs proper documents, a compliance check and an accurate submission through the CPCB system. Errors or missing records can delay it or lead to rejection. ARKCA Corporate Solutions supports you from start to finish.",
    help: [
      { title: "Regulatory guidance", text: "We explain the CPCB guidelines for waste tyres that apply before you start." },
      { title: "Compliance record verification", text: "We review your past compliance records, recycling targets and payment receipts to confirm your obligations are met." },
      { title: "Document preparation", text: "We compile and organise certificate details, business registration information, compliance records and supporting declarations." },
      { title: "Correct form and filing", text: "We make sure the right CPCB surrender form is chosen and filled in accurately." },
      { title: "Submission and follow-up", text: "We help you submit the application and coordinate with the authorities, where needed, until you receive confirmation." },
      { title: "End-to-end support", text: "From the first consultation to the final confirmation, we handle the process efficiently and in line with the rules." },
    ],
    documentsTitle: "What documents are needed for EPR tyre waste surrender?",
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
  },
};

export const tyreStream: LiveStream = {
  image: { src: "/images/epr/tyre-waste.jpg", alt: "Stacked used tyres beside a bin of shredded rubber at a recycling facility" },
  whatIsEpr: {
    heading: "What is EPR?",
    paragraphs: [
      "Extended Producer Responsibility (EPR) is an environmental compliance framework that makes producers, importers, brand owners and other stakeholders responsible for managing their products in an environmentally sound way once they reach the end of their useful life.",
      "The aim is that the waste from these products is collected, recycled, recovered or disposed of responsibly, so its impact on the environment is reduced.",
    ],
  },
  obligationsTitle: "What EPR for tyre waste covers",
  obligations: [
    { label: "", text: "Collection of end-of-life tyres through authorised channels" },
    { label: "", text: "Recycling and retreading of waste tyres" },
    { label: "", text: "Safe disposal of what cannot be recovered" },
    { label: "", text: "Annual targets met with EPR certificates from certified tyre recyclers" },
  ],
  services: [
    {
      key: "registration",
      summary: "Register on the CPCB waste tyre EPR portal.",
      keywords: ["CPCB portal", "Eligibility", "Application filing", "Status tracking"],
      title: "EPR Registration for Tyre Waste",
      intro:
        "We help you obtain CPCB waste tyre EPR registration by preparing and verifying your documents and completing the portal filings.",
      listTitle: "Our support includes:",
      list: [
        "CPCB waste tyre EPR portal registration",
        "Documentation review and preparation",
        "Business eligibility assessment",
        "Application filing and submission",
        "Registration status tracking",
      ],
      ctaLabel: "Get Registered Today",
    },
    {
      key: "compliance",
      summary: "Annual targets, records and returns, monitored all year.",
      keywords: ["Annual targets", "Monitoring", "Records", "Annual returns", "Regulatory updates"],
      title: "EPR Compliance for Tyre Waste",
      intro:
        "Staying compliant means monitoring your EPR targets and obligations continuously. ARKCA manages your annual compliance requirements.",
      listTitle: "Our compliance services include:",
      list: [
        "Annual EPR target calculation",
        "Compliance planning and monitoring",
        "Record maintenance and documentation",
        "Annual return filing support",
        "Regulatory advisory and updates",
      ],
      ctaLabel: "Stay Compliant With ARKCA",
    },
    {
      key: "credit-transfer",
      summary: "Certified tyre recyclers issue EPR certificates that you transfer to meet targets.",
      keywords: ["Certified recyclers", "EPR certificates", "CPCB portal", "Annual targets"],
      title: "EPR Credit Transfer for Tyre Waste",
      intro:
        "Tyre EPR runs on a digital EPR certificate system. Certified tyre recyclers issue certificates only after processing acceptable waste tyres under CPCB guidelines. The certificates are uploaded to the CPCB EPR portal and transferred to obligated entities to help them meet their annual targets.",
      ctaLabel: "Contact Us for Credit Transfer",
    },
    {
      key: "legal-issues",
      summary: "Missed duties can bring legal action, penalties and restrictions.",
      keywords: ["Legal action", "Penalties", "Operating restrictions", "Certificate management", "Reporting"],
      title: "EPR Legal Issues for Tyre Waste",
      intro:
        "Businesses covered by tyre EPR must follow CPCB rules on registration, meeting recycling targets, managing EPR certificates and annual reporting. Falling short can lead to legal action, financial penalties and restrictions on operations.",
      ctaLabel: "For Legal Issues Call ARKCA",
    },
    {
      key: "surrender",
      summary: "Stopped making, importing or selling tyres? Clear dues, then surrender.",
      keywords: ["Pending obligations", "Compliance filings", "Regulatory dues", "Ownership change"],
      title: "EPR Surrender for Tyre Waste",
      intro:
        "Surrender cancels your EPR registration with CPCB when you permanently stop making, importing or selling tyres in India, or when a change in ownership needs a fresh registration.",
      listTitle: "Before approval:",
      list: [
        "All pending EPR obligations must be fulfilled",
        "Compliance filings must be completed",
        "Outstanding regulatory dues must be cleared",
      ],
      ctaLabel: "Contact Us for EPR Surrender",
    },
  ],
};
