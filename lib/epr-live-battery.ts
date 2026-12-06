import type { LiveStream, LiveTask } from "@/lib/epr-live";
import type { TaskKey } from "@/lib/epr";

/**
 * Battery Waste copy, based on arkcacorporate.com/service/epr/battery-waste/ and its task pages.
 * Rephrased, keywords kept (EPR, CPCB, Battery Waste Management Rules 2022, PIBO, registered
 * recyclers, EPR certificates, annual returns, environmental compensation).
 *
 * Live-site errors NOT carried over:
 *  - the Registration page is the plastic page (plastic packaging, "Tyre Category Details");
 *  - the Credit Transfer intro has a paragraph about Construction and Demolition waste;
 *  - the Surrender page says "Plastic Producers" and "Discontinuation of Plastic Operations".
 * Registration is rewritten from the battery overview block on the same site.
 */

const surrender: LiveTask = {
  heading: "EPR Surrender for Battery Waste",
  intro:
    "EPR surrender is for producers, importers and brand owners (PIBOs) who plan to surrender their EPR battery waste registration to CPCB.",
  lead: {
    title: "Not sure how to surrender your EPR battery waste registration?",
    sub: "Talk to us and we will take you through the surrender process step by step.",
    text: "ARKCA Corporate offers EPR consultation that simplifies surrendering your registration. Our team helps you to:",
    bullets: [
      "Complete the EPR battery waste surrender form correctly",
      "Gather the documents required to surrender the registration",
      "Submit the form and documents along with the surrender confirmation",
    ],
  },
  whyTitle: "What is EPR surrender all about?",
  why: [
    { title: "Discontinuation of battery operations", text: "When a company stops making, importing or selling batteries, it no longer needs to hold an EPR registration." },
    { title: "Transfer of business ownership", text: "If the business changes hands, the existing registration may need to be surrendered so the new entity can apply afresh with the Central Pollution Control Board." },
    { title: "Environmental compliance penalties", text: "Environmental Compensation (EC) penalties can sometimes push a company to surrender its registration while it puts corrective compliance in place." },
  ],
  howTitle: "How to start the EPR battery waste surrender process",
  how: [
    { title: "Know the rules", text: "Understand the waste management rules and amendments that apply to your registration before you begin." },
    { title: "Read your terms and conditions", text: "Go through the terms attached to your EPR certificate so every compliance obligation is clear." },
    { title: "Prepare your documents", text: "Check your compliance records, including EPR payment receipts, target fulfilment and details of the battery categories you handled." },
    { title: "Verify business details", text: "Have your business address, registration number, certificate number and original issue date ready and correct." },
    { title: "Identify the correct form", text: "Pick the right surrender form for cancelling the registration and complete every section accurately to avoid delay or rejection." },
    { title: "Submit to CPCB", text: "Send the completed CPCB form with the supporting documents for verification by the Central Pollution Control Board." },
  ],
  helpTitle: "How ARKCA helps with EPR battery waste surrender",
  helpIntro:
    "A surrender needs proper documents, a compliance check and an accurate submission through the CPCB system. Errors or missing records can delay it or lead to rejection. ARKCA Corporate Solutions supports you from start to finish.",
  help: [
    { title: "Regulatory guidance", text: "We explain the Battery Waste Management Rules and CPCB guidelines that apply before you start." },
    { title: "Compliance record verification", text: "We review your past compliance records, recycling targets and payment receipts to confirm your obligations are met." },
    { title: "Document preparation", text: "We compile and organise certificate details, business registration information, compliance records and supporting declarations." },
    { title: "Correct form and filing", text: "We make sure the right CPCB surrender form is chosen and filled in accurately." },
    { title: "Submission and follow-up", text: "We help you submit the application and coordinate with the authorities, where needed, until you receive confirmation." },
    { title: "End-to-end support", text: "From the first consultation to the final confirmation, we handle the process efficiently and in line with the rules." },
  ],
  documentsTitle: "What documents are needed for EPR battery waste surrender?",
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

export const batteryTasks: Partial<Record<TaskKey, LiveTask>> = {
  registration: {
    heading: "EPR Registration for Battery Waste",
    intro:
      "Under the Battery Waste Management Rules, 2022, every producer, importer and brand owner (PIBO) placing batteries on the Indian market needs EPR registration through the CPCB online portal. You declare your company details, battery categories and the quantity you place on the market.",
    whyTitle: "Why battery EPR registration matters",
    why: [
      { title: "Legal foundation", text: "CPCB registration is the base of your battery waste compliance." },
      { title: "Permission to sell", text: "Without valid registration, selling or distributing batteries in India is prohibited." },
      { title: "Category and quantity declared", text: "You declare Portable, Automotive, EV or Industrial batteries and the tonnes placed on the market." },
      { title: "Start of yearly duties", text: "Registration leads into annual collection and recycling targets and periodic returns." },
    ],
    documentsTitle: "What documents are needed for EPR battery waste registration?",
    documents: [
      "Company PAN card",
      "GST certificate",
      "Certificate of incorporation / partnership deed",
      "Import Export Code (if importer)",
      "Authorised signatory ID proof",
      "Authorisation letter for the signatory",
      "Battery category details (Portable, Automotive, EV, Industrial)",
      "Quantity placed on the market, in tonnes",
      "Sales data for the previous financial year",
      "Product brochure",
      "CIN details",
      "Digital Signature Certificate",
      "MSME certificate (if applicable)",
    ],
  },
  compliance: {
    heading: "EPR Compliance for Battery Waste",
    intro:
      "Battery waste EPR compliance means meeting annual targets for the collection, recycling, refurbishment and safe disposal of waste batteries. It covers filing returns, keeping records, meeting recycling targets and submitting reports through the official EPR portal within the prescribed timelines.",
    whyTitle: "Why battery EPR compliance is needed",
    why: [
      { title: "Target fulfilment", text: "Makes sure annual recycling and collection obligations are met." },
      { title: "Regulatory safety", text: "Protects your business from notices, inspections and legal complications." },
      { title: "Data transparency", text: "Keeps accurate records ready for regulatory audits and reporting." },
      { title: "Operational continuity", text: "Prevents business interruptions caused by non-compliance findings." },
      { title: "Environmental responsibility", text: "Supports sustainable waste management and pollution reduction." },
      { title: "Brand positioning", text: "Presents your company as environmentally responsible." },
      { title: "Risk management", text: "Lowers the financial and reputational risk of environmental violations." },
      { title: "Stakeholder confidence", text: "Builds investor and partner confidence through compliant operations." },
    ],
    documentsTitle: "What documents are needed for EPR battery waste compliance?",
    documents: [
      "Valid EPR registration certificate",
      "Annual sales data",
      "Waste generation data",
      "Recycler agreements",
      "Recycling certificates",
      "Purchase invoices",
      "Collection records",
      "Quarterly / annual returns",
      "Credit purchase documents",
      "Audit reports (if applicable)",
    ],
  },
  "credit-transfer": {
    heading: "EPR Credit Transfer for Battery Waste",
    intro:
      "With EPR credit transfer, producers buy or transfer recycling credits generated by authorised recyclers. The credits represent verified recycling of battery waste and help a company meet its EPR targets when its own collection falls short.",
    whyTitle: "Why battery EPR credit transfer is needed",
    why: [
      { title: "Target adjustment", text: "Balances any shortfall in your annual recycling obligations." },
      { title: "Flexible compliance", text: "Gives you another efficient way to meet EPR requirements." },
      { title: "Cost optimisation", text: "Reduces the burden of running your own waste collection system." },
      { title: "Verified recycling", text: "Confirms that recycling was completed by authorised recyclers." },
      { title: "Time efficiency", text: "Saves the administrative effort of handling waste directly." },
      { title: "Digital tracking", text: "Lets you monitor transactions transparently on the official EPR portal." },
      { title: "Scalable solution", text: "Suits businesses whose product sales volumes fluctuate." },
      { title: "Operational ease", text: "Simplifies compliance for importers and brand owners." },
    ],
    documentsTitle: "What documents are needed for EPR battery waste credit transfer?",
    documents: [
      "Valid EPR registration",
      "Agreement with authorised recycler",
      "Credit transfer request form",
      "Recycling certificates",
      "Invoice for credit purchase",
      "Sales data for target calculation",
      "Annual return copy",
      "Portal transaction records",
    ],
  },
  "legal-issues": {
    heading: "EPR Legal Issues for Battery Waste",
    intro:
      "Legal support for battery waste EPR covers notices, environmental compensation claims, compliance disputes and regulatory proceedings. It includes representation before the authorities and corrective steps to resolve violations under the battery waste management regulations.",
    whyTitle: "Why battery EPR legal support is needed",
    why: [
      { title: "Notice response", text: "Gives a structured reply to regulatory notices and queries." },
      { title: "Penalty defence", text: "Helps reduce or contest environmental compensation charges." },
      { title: "Compliance rectification", text: "Corrects documentation and reporting errors." },
      { title: "Legal representation", text: "Offers professional support during hearings or investigations." },
      { title: "Risk mitigation", text: "Stops minor compliance issues from escalating." },
      { title: "Business protection", text: "Safeguards operations from suspension or cancellation risk." },
      { title: "Documentation review", text: "Checks that every filing meets regulatory standards." },
      { title: "Regulatory clarity", text: "Interprets the legal provisions so you can decide with confidence." },
    ],
    documentsTitle: "What documents are needed for EPR battery waste legal issues?",
    documents: [
      "EPR registration certificate",
      "Copy of notice",
      "Compliance records",
      "Sales and recycling data",
      "Credit transaction records",
      "Previous correspondence",
      "Company incorporation documents",
      "Board resolution / authorisation letter",
    ],
  },
  surrender,
};

export const batteryStream: LiveStream = {
  image: { src: "/images/epr/battery-waste.jpg", alt: "Portable, automotive and EV batteries sorted on racks for recycling" },
  whatIsEpr: {
    heading: "What is EPR?",
    paragraphs: [
      "Extended Producer Responsibility (EPR) is an environmental policy framework that makes producers responsible for their products at end of life. That includes manufacturers, importers and brand owners, who must make sure the products they put on the market are collected, recycled, refurbished or disposed of in an environmentally sound way, rather than ending up in landfills or water bodies.",
      "Producers set up systems to take back the waste their products create and report their compliance to the regulators. This moves the burden of waste management from governments and taxpayers to the businesses that sell the products.",
    ],
  },
  obligations: [
    { label: "", text: "Register on the CPCB EPR portal, declaring battery category and quantity" },
    { label: "", text: "Meet annual collection and recycling targets through registered recyclers" },
    { label: "", text: "File periodic returns on the CPCB portal" },
    { label: "", text: "Keep transaction records and recycling certificates" },
  ],
  services: [
    {
      key: "registration",
      summary: "Register on the CPCB portal with your battery categories and quantities.",
      keywords: ["PIBO", "CPCB portal", "Battery categories", "Quantity in tonnes", "Authorised signatory"],
      title: "EPR Registration for Battery Waste",
      intro:
        "Every producer, importer and brand owner placing batteries on the Indian market must register on the CPCB online portal.",
      listTitle: "Registration requires:",
      list: [
        "Company details and authorised signatory information",
        "Battery category declaration (Portable, Automotive, EV, Industrial)",
        "Quantity placed on the market, in tonnes",
        "Supporting documents such as GST, IEC (for importers) and the incorporation certificate",
      ],
      outro: ["Without valid registration, selling or distributing batteries in India is prohibited."],
      ctaLabel: "Get Registered Today",
    },
    {
      key: "compliance",
      summary: "Compliance is performance-based: annual targets, returns and records.",
      keywords: ["Annual targets", "Registered recyclers", "Periodic returns", "Recycling certificates", "Transaction records"],
      title: "EPR Compliance for Battery Waste",
      intro: "Compliance is more than registration. It is performance-based responsibility. Producers must:",
      list: [
        "Meet annual collection and recycling targets based on the quantity of batteries placed on the market",
        "Ensure environmentally sound recycling through registered recyclers",
        "File periodic returns on the CPCB EPR portal",
        "Keep transaction records and recycling certificates",
      ],
      outro: [
        "Targets rise progressively over the years.",
        "Missing targets results in environmental compensation charges imposed by CPCB.",
      ],
      ctaLabel: "Stay Compliant With ARKCA",
    },
    {
      key: "credit-transfer",
      summary: "Buy recycler-generated EPR credits to meet your annual targets.",
      keywords: ["Registered recyclers", "EPR credits", "CPCB portal", "Traceable", "No double counting"],
      title: "EPR Credit Transfer for Battery Waste",
      intro:
        "The Battery Waste Management Rules, 2022 introduced an EPR credit trading system. Registered recyclers generate EPR certificates (credits) after recycling eligible battery waste and upload them to the CPCB portal. Producers can purchase credits to meet their annual recycling targets.",
      outro: [
        "The system is traceable, prevents double counting and keeps compliance transparent. Credit validity and use follow CPCB guidelines.",
      ],
      ctaLabel: "Contact Us for Credit Transfer",
    },
    {
      key: "legal-issues",
      summary: "Non-compliance can bring compensation, suspension or prosecution.",
      keywords: ["Environmental compensation", "Suspension", "Environment (Protection) Act, 1986", "Audits", "Misreporting"],
      title: "EPR Legal Issues for Battery Waste",
      listTitle: "Non-compliance can trigger:",
      list: [
        "Environmental compensation (monetary penalties)",
        "Cancellation or suspension of registration",
        "Prosecution under the Environment (Protection) Act, 1986",
        "Business operation restrictions",
      ],
      outro: [
        "CPCB monitors compliance through portal data, audits and reconciliation of recycling records. Misreporting or fraudulent documentation may attract serious legal consequences.",
      ],
      ctaLabel: "For Legal Issues Call ARKCA",
    },
    {
      key: "surrender",
      summary: "Stopped placing batteries on the market? Clear dues, then surrender.",
      keywords: ["EPR liabilities", "Annual returns", "Compensation cleared", "CPCB portal"],
      title: "EPR Surrender for Battery Waste",
      intro:
        "If a producer discontinues business or stops placing batteries on the Indian market, it must apply to surrender its EPR registration through the CPCB portal.",
      listTitle: "Before surrender is approved:",
      list: [
        "All pending EPR liabilities must be fulfilled",
        "Annual returns must be filed",
        "Outstanding environmental compensation must be cleared",
      ],
      outro: ["CPCB processes the surrender request only after verifying compliance."],
      ctaLabel: "Contact Us for EPR Surrender",
    },
  ],
};
