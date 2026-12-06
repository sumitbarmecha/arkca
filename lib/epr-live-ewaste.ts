import type { LiveStream, LiveTask } from "@/lib/epr-live";
import type { TaskKey } from "@/lib/epr";

/**
 * E-Waste copy, based on arkcacorporate.com/service/epr/e-waste/ and its five task pages.
 * Rephrased, with the keywords kept (EPR, CPCB, E-Waste (Management) Rules 2022, PIBO,
 * authorised recyclers, EPR certificates, annual returns).
 *
 * The live site has copy-paste errors that are NOT carried over: the e-waste overview blocks for
 * registration, credit transfer, legal issues and surrender describe batteries, and the surrender
 * page mentions "plastic" and "battery" operations. Those blocks are rewritten for e-waste using
 * the e-waste task pages, and generic rules text only where it applies to any EPR stream.
 */

export const ewasteTasks: Partial<Record<TaskKey, LiveTask>> = {
  registration: {
    heading: "EPR Registration for E-Waste",
    intro:
      "EPR registration for e-waste is the approval that manufacturers, importers and sellers of electrical and electronic equipment need before they can meet their e-waste obligations. You apply on the official CPCB portal, submit your business and product details, and receive authorisation to operate within the rules.",
    whyTitle: "Why e-waste EPR registration matters",
    why: [
      { title: "Legal compliance", text: "Lets you operate lawfully under the e-waste management rules and keeps enforcement action away." },
      { title: "Business continuity", text: "Protects your product sales from disruption caused by non-compliance." },
      { title: "Market authorisation", text: "Supports the sale and distribution of electronic goods across India without restrictions." },
      { title: "Penalty avoidance", text: "Lowers the risk of environmental compensation charges and financial liability." },
      { title: "Brand credibility", text: "Shows customers and stakeholders that you manage e-waste responsibly." },
      { title: "Regulatory transparency", text: "Places your company on the official environmental compliance record." },
      { title: "Competitive advantage", text: "Strengthens your position by meeting sustainability standards the market expects." },
      { title: "Operational legitimacy", text: "Builds trust with vendors, recyclers and channel partners." },
    ],
    documentsTitle: "What documents are needed for EPR e-waste registration?",
    documents: [
      "Company PAN card",
      "GST registration certificate",
      "Certificate of incorporation / partnership deed",
      "Memorandum and Articles of Association",
      "Import Export Code (if applicable)",
      "Authorised signatory ID proof",
      "Authorisation letter",
      "Product details (EEE category)",
      "Sales data for the previous financial year",
      "CIN details",
      "MSME certificate (if applicable)",
      "Digital Signature Certificate",
    ],
  },
  compliance: {
    heading: "EPR Compliance for E-Waste",
    intro:
      "EPR compliance for e-waste means meeting the annual collection and recycling targets set by the authorities. It covers filing periodic returns, keeping transaction records, working with authorised recyclers, and updating your fulfilment status on the EPR portal within the prescribed timelines.",
    whyTitle: "Why e-waste EPR compliance is needed",
    why: [
      { title: "Target achievement", text: "Makes sure your annual recycling obligations are met as the rules require." },
      { title: "Inspection readiness", text: "Keeps the documents ready that environmental audits and inspections ask for." },
      { title: "Operational stability", text: "Helps prevent suspension or cancellation of your EPR authorisation." },
      { title: "Environmental responsibility", text: "Supports the sustainable disposal and recycling of electronic waste." },
      { title: "Data accuracy", text: "Keeps records correct for regulatory submissions and reporting." },
      { title: "Financial protection", text: "Reduces exposure to environmental compensation and penalties." },
      { title: "Stakeholder confidence", text: "Builds investor and partner trust through compliant operations." },
      { title: "Long-term sustainability", text: "Keeps your business aligned with changing environmental regulations." },
    ],
    documentsTitle: "What documents are needed for EPR e-waste compliance?",
    documents: [
      "Valid EPR registration certificate",
      "Annual sales report",
      "E-waste generation data",
      "Agreements with authorised recyclers",
      "Recycling certificates",
      "Collection records",
      "Purchase invoices",
      "Quarterly / annual returns",
      "Credit purchase records",
      "Audit documents (if applicable)",
    ],
  },
  "credit-transfer": {
    heading: "EPR Credit Transfer for E-Waste",
    intro:
      "With EPR credit transfer, producers buy verified recycling credits from authorised recyclers to meet their annual e-waste targets. Each credit stands for documented recycling of e-waste and is recorded on the official portal for regulatory validation.",
    whyTitle: "Why e-waste EPR credit transfer is needed",
    why: [
      { title: "Flexible compliance", text: "Gives you another efficient way to meet recycling targets." },
      { title: "Shortfall management", text: "Covers gaps left by your own collection and recycling activity." },
      { title: "Cost efficiency", text: "Cuts the infrastructure cost of running your own collection system." },
      { title: "Verified documentation", text: "Confirms that recycling was done by authorised entities only." },
      { title: "Digital transparency", text: "Lets you track transactions securely on the official portal." },
      { title: "Time optimisation", text: "Reduces the administrative effort of fulfilling compliance." },
      { title: "Scalable support", text: "Suits growing businesses whose sales volumes keep rising." },
      { title: "Risk reduction", text: "Helps you avoid penalties linked to unmet targets." },
    ],
    documentsTitle: "What documents are needed for EPR e-waste credit transfer?",
    documents: [
      "EPR registration certificate",
      "Agreement with authorised recycler",
      "Credit transfer application",
      "Recycling certificates",
      "Invoice for credit purchase",
      "Annual sales data",
      "Return filing details",
      "Portal transaction records",
    ],
  },
  "legal-issues": {
    heading: "EPR Legal Issues for E-Waste",
    intro:
      "Legal support for e-waste EPR covers replying to show-cause notices, handling environmental compensation claims, managing disputes, and representing your business before the regulatory authorities to settle compliance matters.",
    whyTitle: "Why e-waste EPR legal support is needed",
    why: [
      { title: "Notice handling", text: "Gives a structured response to regulatory queries and enforcement action." },
      { title: "Penalty mitigation", text: "Helps reduce or contest environmental compensation charges." },
      { title: "Compliance correction", text: "Fixes reporting errors and documentation gaps." },
      { title: "Legal representation", text: "Supports you in hearings and proceedings before environmental authorities." },
      { title: "Operational safeguard", text: "Helps prevent suspension or cancellation of your registration." },
      { title: "Risk management", text: "Limits long-term legal and financial exposure." },
      { title: "Documentation audit", text: "Reviews your filings for accuracy and completeness." },
      { title: "Regulatory guidance", text: "Explains the environmental provisions so you can decide with clarity." },
    ],
    documentsTitle: "What documents are needed for EPR e-waste legal issues?",
    documents: [
      "EPR registration certificate",
      "Copy of notice / order",
      "Compliance records",
      "Sales and recycling data",
      "Credit transaction details",
      "Previous correspondence",
      "Company incorporation documents",
      "Authorisation letter / board resolution",
    ],
  },
  surrender: {
    heading: "EPR Surrender for E-Waste",
    intro:
      "EPR surrender is for producers, importers and brand owners (PIBOs) who plan to surrender their EPR e-waste registration to CPCB.",
    lead: {
      title: "Not sure how to surrender your EPR e-waste registration?",
      sub: "Talk to us and we will take you through the surrender process step by step.",
      text: "ARKCA Corporate offers EPR consultation that simplifies surrendering your registration. Our team helps you to:",
      bullets: [
        "Complete the EPR e-waste surrender form correctly",
        "Gather the documents required to surrender the registration",
        "Submit the form and documents along with the surrender confirmation",
      ],
    },
    whyTitle: "What is EPR surrender all about?",
    why: [
      { title: "Discontinuation of e-waste operations", text: "When a company stops making, importing or selling electrical and electronic equipment, it no longer needs to hold an EPR registration." },
      { title: "Transfer of business ownership", text: "If the business changes hands, the existing registration may need to be surrendered so the new entity can apply afresh with the Central Pollution Control Board." },
      { title: "Environmental compliance penalties", text: "Environmental Compensation (EC) penalties can sometimes push a company to surrender its registration while it puts corrective compliance in place." },
    ],
    howTitle: "How to start the EPR e-waste surrender process",
    how: [
      { title: "Know the rules", text: "Understand the waste management rules and amendments that apply to your registration before you begin." },
      { title: "Read your terms and conditions", text: "Go through the terms attached to your EPR certificate so every compliance obligation is clear." },
      { title: "Prepare your documents", text: "Check your compliance records, including EPR payment receipts, target fulfilment and details of the e-waste categories you handled." },
      { title: "Verify business details", text: "Have your business address, registration number, certificate number and original issue date ready and correct." },
      { title: "Identify the correct form", text: "Pick the right surrender form for cancelling the registration and complete every section accurately to avoid delay or rejection." },
      { title: "Submit to CPCB", text: "Send the completed CPCB form with the supporting documents for verification by the Central Pollution Control Board." },
    ],
    helpTitle: "How ARKCA helps with EPR e-waste surrender",
    helpIntro:
      "A surrender needs proper documents, a compliance check and an accurate submission through the CPCB system. Errors or missing records can delay it or lead to rejection. ARKCA Corporate Solutions supports you from start to finish.",
    help: [
      { title: "Regulatory guidance", text: "We explain the E-Waste Management Rules and CPCB guidelines that apply before you start." },
      { title: "Compliance record verification", text: "We review your past compliance records, recycling targets and payment receipts to confirm your obligations are met." },
      { title: "Document preparation", text: "We compile and organise certificate details, business registration information, compliance records and supporting declarations." },
      { title: "Correct form and filing", text: "We make sure the right CPCB surrender form is chosen and filled in accurately." },
      { title: "Submission and follow-up", text: "We help you submit the application and coordinate with the authorities, where needed, until you receive confirmation." },
      { title: "End-to-end support", text: "From the first consultation to the final confirmation, we handle the process efficiently and in line with the rules." },
    ],
    documentsTitle: "What documents are needed for EPR e-waste surrender?",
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

export const ewasteStream: LiveStream = {
  image: { src: "/images/epr/e-waste.jpg", alt: "Old laptops, circuit boards and phones sorted on racks for e-waste recycling" },
  whatIsEpr: {
    heading: "What is EPR?",
    paragraphs: [
      "Extended Producer Responsibility (EPR) is a framework in Indian environmental law that makes producers responsible for managing their products once they reach end of life. Rather than passing the cost of waste management to municipalities or consumers, EPR legally requires manufacturers, importers and brand owners to arrange proper collection, recycling, refurbishment or disposal.",
      "The aim is a circular economy, where valuable materials are recovered and pollution is kept to a minimum.",
    ],
    listTitle: "Under EPR, producers must:",
    list: [
      "Register with the Central Pollution Control Board (CPCB)",
      "Meet annual recycling or recovery targets",
      "Maintain transaction records",
      "File periodic compliance returns",
    ],
  },
  obligations: [
    { label: "", text: "Obtain EPR registration through the CPCB online portal" },
    { label: "", text: "Achieve annual recycling targets based on the quantity placed on the market" },
    { label: "", text: "Procure EPR certificates generated by authorised recyclers" },
    { label: "", text: "File returns and maintain transparent compliance records" },
  ],
  services: [
    {
      key: "registration",
      summary: "Register on the CPCB portal as a producer, importer or brand owner of EEE.", keywords: ["PIBO", "CPCB portal", "EEE categories", "Product quantities", "Authorisation"],
      title: "EPR Registration for E-Waste",
      intro:
        "Register on the CPCB portal as a producer, importer or brand owner of electrical and electronic equipment, with your product categories and quantities declared.",
      ctaLabel: "Get Registered Today",
    },
    {
      key: "compliance",
      summary: "Registration is only the start. Targets rise each year.", keywords: ["Annual targets", "Collection", "CPCB-registered recyclers", "Digital records", "Annual returns"],
      title: "EPR Compliance for E-Waste",
      intro: "EPR compliance is performance-driven, so registration alone is not enough. Producers must:",
      list: [
        "Meet annual collection and recycling targets based on the quantity placed on the market",
        "Ensure recycling through CPCB-registered recyclers",
        "Keep digital records of transactions",
        "File annual returns on the CPCB portal",
      ],
      outro: [
        "Recycling targets rise progressively over time.",
        "Missing a target may result in environmental compensation imposed by CPCB.",
      ],
      ctaLabel: "Stay Compliant With ARKCA",
    },
    {
      key: "credit-transfer",
      summary: "Buy EPR certificates from authorised recyclers to meet your targets.", keywords: ["Authorised recyclers", "EPR certificates", "Portal records", "Shortfall cover"],
      title: "EPR Credit Transfer for E-Waste",
      intro:
        "Authorised recyclers generate EPR certificates for the e-waste they recycle. Producers buy these certificates to meet their annual targets, and the transactions are recorded on the official portal.",
      outro: ["Plan your credit purchases early so you do not face a shortfall at the end of the compliance year."],
      ctaLabel: "Contact Us for Credit Transfer",
    },
    {
      key: "legal-issues",
      summary: "Missed targets or wrong reporting can bring action. We help you respond.", keywords: ["Show-cause notice", "Environmental compensation", "Disputes", "Regulatory action"],
      title: "EPR Legal Issues for E-Waste",
      intro:
        "Missed targets or inaccurate reporting can lead to environmental compensation and regulatory action. We help with show-cause notices, compensation claims and disputes before the authorities.",
      ctaLabel: "For Legal Issues Call ARKCA",
    },
    {
      key: "surrender",
      summary: "Stopped placing electronics on the market? Clear dues, then surrender.", keywords: ["Pending targets", "Returns filed", "Compensation cleared", "CPCB portal"],
      title: "EPR Surrender for E-Waste",
      intro:
        "If you stop placing electrical and electronic equipment on the Indian market, you apply to surrender your registration through the CPCB portal.",
      listTitle: "Before approval:",
      list: [
        "All pending targets must be fulfilled",
        "Returns must be filed",
        "Environmental compensation, if any, must be cleared",
      ],
      ctaLabel: "Contact Us for EPR Surrender",
    },
  ],
};






