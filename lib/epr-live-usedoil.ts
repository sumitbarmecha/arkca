import type { LiveStream, LiveTask } from "@/lib/epr-live";
import { surrenderTask } from "@/lib/epr-live-surrender";
import type { TaskKey } from "@/lib/epr";

/**
 * Used Oil copy, based on arkcacorporate.com/service/epr/used-oil/ and its task pages.
 * Rephrased, keywords kept (EPR, CPCB, base oil, lubrication oil, re-refining, registered
 * recyclers, EPR certificates, Hazardous Waste Rules, environmental compensation).
 *
 * Live-site errors NOT carried over: the Surrender page says "Plastic License", "Plastic
 * Producers" and "Plastic Operations". It also names "Used Oil Management Rules", which the rest
 * of the site does not; this copy refers to CPCB guidelines for used oil instead.
 */

export const usedOilTasks: Partial<Record<TaskKey, LiveTask>> = {
  registration: {
    heading: "EPR Registration for Used Oil",
    intro:
      "EPR registration for used oil is the mandatory authorisation for producers and importers of base oil or lubricants. You submit your company details, product information and sales data on the designated portal and receive approval to meet your used oil recycling obligations.",
    whyTitle: "Why used oil EPR registration is needed",
    why: [
      { title: "Legal authorisation", text: "Keeps the manufacture and import of lubricants lawful under the used oil waste management regulations." },
      { title: "Regulatory compliance", text: "Records your business details in the official environmental compliance system." },
      { title: "Penalty avoidance", text: "Lowers the risk of environmental compensation and enforcement action." },
      { title: "Market continuity", text: "Prevents disruption to lubricant sales caused by non-compliance." },
      { title: "Business credibility", text: "Strengthens trust with distributors, dealers and the authorities." },
      { title: "Operational stability", text: "Avoids suspension or cancellation of your environmental approvals." },
      { title: "Sustainable branding", text: "Shows your commitment to responsible oil recycling." },
      { title: "Growth facilitation", text: "Supports expansion into new markets with valid regulatory approval." },
    ],
    documentsTitle: "What documents are needed for EPR used oil registration?",
    documents: [
      "Company PAN card",
      "GST registration certificate",
      "Certificate of incorporation / partnership deed",
      "Memorandum and Articles of Association",
      "Import Export Code (if applicable)",
      "Authorised signatory ID proof",
      "Authorisation letter",
      "Product details (base oil / lubricant category)",
      "Sales data for the previous financial year",
      "CIN details",
      "MSME certificate (if applicable)",
      "Digital Signature Certificate",
    ],
  },
  compliance: {
    heading: "EPR Compliance for Used Oil",
    intro:
      "Used oil EPR compliance means meeting annual recycling or re-refining targets based on your lubricant sales volume. It covers keeping records, working with registered used oil recyclers, filing periodic returns and updating your compliance status on the official portal within the prescribed timelines.",
    whyTitle: "Why used oil EPR compliance is needed",
    why: [
      { title: "Target fulfilment", text: "Makes sure annual recycling and re-refining obligations are met as mandated." },
      { title: "Inspection readiness", text: "Keeps the documents ready that environmental audits and inspections ask for." },
      { title: "Operational continuity", text: "Helps prevent cancellation or suspension of your EPR registration." },
      { title: "Environmental protection", text: "Supports the safe disposal and recycling of hazardous used oil." },
      { title: "Financial protection", text: "Reduces exposure to penalties and environmental compensation." },
      { title: "Data transparency", text: "Keeps sales and recycling data accurate." },
      { title: "Stakeholder confidence", text: "Builds trust with investors and supply chain partners." },
      { title: "Long-term compliance", text: "Keeps operations aligned with changing hazardous waste regulations." },
    ],
    documentsTitle: "What documents are needed for EPR used oil compliance?",
    documents: [
      "Valid EPR registration certificate",
      "Annual lubricant sales data",
      "Agreements with registered used oil recyclers",
      "Recycling / re-refining certificates",
      "Used oil processing records",
      "Purchase invoices",
      "Quarterly / annual returns",
      "Credit purchase records",
      "Audit reports (if applicable)",
    ],
  },
  "credit-transfer": {
    heading: "EPR Credit Transfer for Used Oil",
    intro:
      "With EPR credit transfer, producers and importers buy verified recycling or re-refining credits from authorised recyclers to meet their annual targets. The credits represent processed used oil and are recorded on the official compliance portal.",
    whyTitle: "Why used oil EPR credit transfer is needed",
    why: [
      { title: "Flexible compliance", text: "Gives you another efficient way to meet used oil recycling targets." },
      { title: "Shortfall management", text: "Covers gaps in your own collection and processing." },
      { title: "Cost optimisation", text: "Reduces the investment needed for your own used oil collection infrastructure." },
      { title: "Verified recycling", text: "Confirms recycling was done by authorised recyclers." },
      { title: "Digital monitoring", text: "Lets you track credit transactions transparently online." },
      { title: "Time efficiency", text: "Reduces the administrative workload of compliance management." },
      { title: "Scalable solution", text: "Suits businesses whose lubricant sales volumes fluctuate." },
      { title: "Risk mitigation", text: "Helps you avoid penalties for unmet annual recycling obligations." },
    ],
    documentsTitle: "What documents are needed for EPR used oil credit transfer?",
    documents: [
      "EPR registration certificate",
      "Agreement with registered used oil recycler",
      "Credit transfer application",
      "Recycling / re-refining certificates",
      "Invoice for credit purchase",
      "Annual sales and target calculation data",
      "Return filing details",
      "Portal transaction records",
    ],
  },
  "legal-issues": {
    heading: "EPR Legal Issues for Used Oil",
    intro:
      "Legal support for used oil EPR covers replying to show-cause notices, handling environmental compensation claims, managing compliance disputes and representing your business before the authorities in hazardous waste and used oil matters.",
    whyTitle: "Why used oil EPR legal support is needed",
    why: [
      { title: "Notice handling", text: "Gives a structured response to regulatory queries and enforcement action." },
      { title: "Penalty mitigation", text: "Helps reduce or contest environmental compensation liabilities." },
      { title: "Compliance rectification", text: "Corrects reporting discrepancies and documentation errors." },
      { title: "Legal representation", text: "Supports you at hearings before the environmental authorities." },
      { title: "Business safeguard", text: "Helps prevent suspension or cancellation of regulatory approvals." },
      { title: "Risk reduction", text: "Limits long-term legal and financial exposure." },
      { title: "Documentation audit", text: "Reviews your compliance filings for accuracy." },
      { title: "Regulatory guidance", text: "Explains the hazardous waste provisions so you can decide with confidence." },
    ],
    documentsTitle: "What documents are needed for EPR used oil legal issues?",
    documents: [
      "EPR registration certificate",
      "Copy of notice / order",
      "Compliance records",
      "Lubricant sales and recycling data",
      "Credit transaction details",
      "Previous correspondence",
      "Company incorporation documents",
      "Authorisation letter / board resolution",
    ],
  },
  surrender: surrenderTask({
    name: "used oil",
    activity: "making, importing or selling lubrication oil",
    guidance: "the CPCB guidelines for used oil",
    categories: "the used oil categories you handled",
  }),
};

export const usedOilStream: LiveStream = {
  image: { src: "/images/epr/used-oil.jpg", alt: "Sealed steel drums and a storage tank at a used oil collection facility" },
  whatIsEpr: {
    heading: "What is EPR?",
    paragraphs: [
      "Extended Producer Responsibility (EPR) is an environmental regulatory mechanism that makes producers responsible for managing the waste their products create once they reach end of life. Rather than leaving disposal to the informal sector or local authorities, producers must ensure environmentally sound collection, recycling or recovery.",
      "Under the CPCB framework, obligated entities must register, meet recycling targets and keep digital compliance records.",
    ],
  },
  obligations: [
    { label: "", text: "Register on the CPCB EPR portal" },
    { label: "", text: "Meet annual used oil recycling or re-refining targets" },
    { label: "", text: "Purchase EPR certificates generated by registered recyclers" },
    { label: "", text: "File annual returns and maintain compliance documentation" },
  ],
  services: [
    {
      key: "registration",
      summary: "Register on the centralised CPCB EPR portal.",
      keywords: ["Producers and importers", "Base oil", "Lubrication oil", "CPCB portal", "Authorised signatory"],
      title: "EPR Registration for Used Oil",
      intro:
        "All producers and importers placing base oil or lubrication oil on the Indian market must register on the centralised CPCB EPR portal.",
      listTitle: "Registration typically requires:",
      list: [
        "Company incorporation and GST details",
        "IEC certificate (for importers)",
        "Details of the base oil or lubrication oil placed on the market",
        "Authorised signatory information",
      ],
      outro: [
        "Without valid registration, producers cannot legally operate in the used oil category. Registration is the baseline for compliance monitoring and target calculation.",
      ],
      ctaLabel: "Get Registered Today",
    },
    {
      key: "compliance",
      summary: "Targets follow the oil you placed on the market last financial year.",
      keywords: ["Annual targets", "Registered re-refiners", "Recycling percentages", "Digital records", "Annual returns"],
      title: "EPR Compliance for Used Oil",
      intro:
        "Compliance is performance-based. You must meet annual recycling or re-refining targets based on the quantity of oil placed on the market in the previous financial year.",
      listTitle: "Key requirements:",
      list: [
        "Channel used oil to CPCB-registered recyclers or re-refiners",
        "Meet the prescribed recycling percentages",
        "Keep digital records of transactions",
        "File annual returns through the CPCB portal",
      ],
      outro: ["Missing targets may result in environmental compensation as determined by CPCB guidelines."],
      ctaLabel: "Stay Compliant With ARKCA",
    },
    {
      key: "credit-transfer",
      summary: "Buy EPR certificates from recyclers and re-refiners to meet targets.",
      keywords: ["EPR certificates", "Re-refiners", "Traceable", "Time-bound", "No double counting"],
      title: "EPR Credit Transfer for Used Oil",
      intro:
        "Used oil EPR runs on a digital certificate system. Registered recyclers and re-refiners generate EPR certificates after processing eligible used oil and upload them to the CPCB portal. Producers buy the certificates to meet their annual obligations.",
      outro: [
        "Certificates are traceable and time-bound, and cannot be double-counted. Plan your purchases early to avoid a deficit at year end.",
      ],
      ctaLabel: "Contact Us for Credit Transfer",
    },
    {
      key: "legal-issues",
      summary: "Non-compliance can bring compensation, suspension and enforcement.",
      keywords: ["Environmental compensation", "Suspension", "Environment (Protection) Act, 1986", "Reporting discrepancies"],
      title: "EPR Legal Issues for Used Oil",
      listTitle: "Non-compliance may attract:",
      list: [
        "Environmental compensation (financial penalties)",
        "Suspension or cancellation of EPR registration",
        "Enforcement action under the Environment (Protection) Act, 1986",
        "Operational and reputational risks",
      ],
      outro: [
        "CPCB monitors data through its centralised portal. Discrepancies in reporting or false documentation can trigger regulatory scrutiny.",
      ],
      ctaLabel: "For Legal Issues Call ARKCA",
    },
    {
      key: "surrender",
      summary: "Stopped placing lubrication oil on the market? Clear dues, then surrender.",
      keywords: ["Pending targets", "Returns filed", "Compensation cleared", "CPCB portal"],
      title: "EPR Surrender for Used Oil",
      intro:
        "If a producer discontinues business or stops placing lubrication oil on the Indian market, it must apply to surrender its EPR registration through the CPCB portal.",
      listTitle: "Before approval:",
      list: [
        "All pending recycling targets must be fulfilled",
        "Returns must be filed",
        "Outstanding environmental compensation must be cleared",
      ],
      outro: ["CPCB processes the surrender only after verifying compliance."],
      ctaLabel: "Contact Us for EPR Surrender",
    },
  ],
};
