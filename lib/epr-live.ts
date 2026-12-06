import type { TaskKey } from "@/lib/epr";
import { batteryStream, batteryTasks } from "@/lib/epr-live-battery";
import { tyreStream, tyreTasks } from "@/lib/epr-live-tyre";
import { usedOilStream, usedOilTasks } from "@/lib/epr-live-usedoil";
import { cdStream, elvStream, nonFerrousStream, packagingStream, swmStream } from "@/lib/epr-live-single";
import { ewasteStream, ewasteTasks } from "@/lib/epr-live-ewaste";

/**
 * Copy taken from the live site (arkcacorporate.com) for specific stream + task pages.
 * Only the typo in the registration page ("EPR Battery Waste") is corrected to "Plastic Waste".
 */
export type LiveTask = {
  heading: string;
  intro: string;
  /** Cards: "why it is needed" / key points. */
  whyTitle: string;
  why: { title: string; text: string }[];
  /** Numbered "how to start" steps. */
  howTitle?: string;
  how?: { title: string; text: string }[];
  /** "How ARKCA helps" items. */
  helpTitle?: string;
  helpIntro?: string;
  help?: { title: string; text: string }[];
  /** Surrender page: lead-in copy and stats. */
  lead?: { title: string; sub: string; text: string; bullets: string[] };
  documentsTitle: string;
  documents: string[];
};

export const liveTasks: Record<string, Partial<Record<TaskKey, LiveTask>>> = {
  "e-waste": ewasteTasks,
  "battery-waste": batteryTasks,
  "tyre-waste": tyreTasks,
  "used-oil": usedOilTasks,
  "plastic-waste": {
    registration: {
      heading: "EPR Plastic Waste Registration for Producers, Importers and Brand Owners",
      intro:
        "Comply with EPR regulations and register your plastic waste obligations through the CPCB EPR portal. EPR Plastic Waste Registration ensures that businesses take responsibility for managing plastic waste generated from their products.",
      whyTitle: "What is EPR Plastic Waste Registration all about?",
      why: [
        { title: "Mandatory Compliance", text: "Businesses using plastic packaging must register under EPR regulations." },
        { title: "Environmental Responsibility", text: "Ensures recycling and proper plastic waste management." },
        { title: "Regulatory Approval", text: "Registration is granted through the CPCB EPR portal." },
      ],
      howTitle: "How to Initiate EPR Registration Process",
      how: [
        { title: "Identify Producer Category", text: "Determine whether your business qualifies as a producer, importer, or brand owner dealing with plastic packaging." },
        { title: "Prepare Required Documents", text: "Collect documents such as GST, PAN, company details, and information about plastic packaging materials used." },
        { title: "Create Portal Account", text: "Register your organisation on the official CPCB EPR portal to begin the plastic waste registration process." },
        { title: "Submit Application Details", text: "Fill out the EPR application form on the CPCB portal with product details, plastic usage quantity, and waste management strategy." },
        { title: "Upload Documents", text: "Upload required compliance documents, recycler agreements, and plastic packaging details for verification." },
        { title: "Receive EPR Certificate", text: "After verification, CPCB issues the EPR Plastic Waste Registration certificate for compliant businesses." },
      ],
      helpTitle: "How ARKCA Helps in the EPR Plastic Waste Registration Process",
      help: [
        { title: "Complete Documentation and Data Preparation", text: "ARKCA assists in preparing business documents, plastic packaging details, and compliance information required for smooth EPR registration." },
        { title: "CPCB Portal Registration and Application Filing", text: "Our experts manage the entire CPCB portal application process to ensure accurate submission and faster approval." },
        { title: "Plastic Waste Management Strategy Planning", text: "We help businesses design an effective EPR strategy for recycling, waste collection, and environmental compliance." },
        { title: "Coordination with Authorized Recyclers", text: "ARKCA connects businesses with authorised recyclers and waste processors to fulfil EPR plastic waste obligations." },
        { title: "Compliance Monitoring and Annual Reporting", text: "Our team supports ongoing compliance, data tracking, and annual EPR reporting requirements." },
        { title: "End-to-End EPR Compliance Support", text: "From registration to long-term compliance, ARKCA provides complete guidance for plastic waste management under EPR rules." },
      ],
      documentsTitle: "What documents needed for EPR for Plastic Waste Registration?",
      documents: [
        "Company PAN Card",
        "GST Registration Certificate",
        "Certificate of Incorporation / Partnership Deed",
        "Memorandum & Articles of Association",
        "Import Export Code (if applicable)",
        "Authorized Signatory ID Proof",
        "Authorization Letter",
        "Plastic Packaging Details (Category-wise)",
        "Sales Data (Previous Financial Year)",
        "CIN Details",
        "MSME Certificate (if applicable)",
        "Digital Signature Certificate",
      ],
    },
    compliance: {
      heading: "EPR for Plastic Waste Compliance",
      intro:
        "Plastic Waste EPR Compliance involves meeting annual collection, recycling, and reuse targets as prescribed under environmental regulations. It includes filing periodic returns, maintaining waste management records, coordinating with registered recyclers, and updating fulfillment details on the official portal within specified timelines.",
      whyTitle: "Why EPR for Plastic Waste Compliance is needed?",
      why: [
        { title: "Target Fulfillment", text: "Ensures annual recycling and reuse obligations are achieved as per regulatory norms." },
        { title: "Inspection Preparedness", text: "Maintains documentation required during audits and environmental inspections." },
        { title: "Operational Continuity", text: "Prevents suspension or cancellation of EPR registration." },
        { title: "Environmental Responsibility", text: "Supports sustainable plastic waste reduction and recycling initiatives." },
        { title: "Financial Protection", text: "Reduces exposure to environmental compensation and penalties." },
        { title: "Data Management", text: "Ensures accurate recordkeeping for regulatory reporting requirements." },
        { title: "Stakeholder Confidence", text: "Enhances investor and partner trust through compliant operations." },
        { title: "Long-Term Sustainability", text: "Aligns business activities with evolving plastic waste regulations." },
      ],
      documentsTitle: "What documents needed for EPR for Plastic Waste Compliance?",
      documents: [
        "Valid EPR Registration Certificate",
        "Annual Sales Data",
        "Plastic Waste Generation Details",
        "Agreements with Registered Recyclers / Processors",
        "Recycling Certificates",
        "Collection Records",
        "Purchase Invoices",
        "Quarterly / Annual Returns",
        "Credit Purchase Records",
        "Audit Reports (if applicable)",
      ],
    },
    "credit-transfer": {
      heading: "EPR for Plastic Waste Credit Transfer",
      intro:
        "EPR Credit Transfer for Plastic Waste allows producers and brand owners to purchase verified recycling credits from authorized recyclers to meet their annual plastic waste management targets. These credits represent processed plastic waste and are reflected on the official compliance portal.",
      whyTitle: "Why EPR for Plastic Waste Credit Transfer is needed?",
      why: [
        { title: "Flexible Compliance", text: "Provides alternative method to meet recycling targets efficiently." },
        { title: "Shortfall Coverage", text: "Helps manage gaps in direct collection and recycling activities." },
        { title: "Cost Optimization", text: "Reduces infrastructure expenses related to independent waste management systems." },
        { title: "Verified Recycling", text: "Ensures waste processing through authorized and registered recyclers." },
        { title: "Digital Tracking", text: "Enables transparent credit monitoring via the official portal." },
        { title: "Time Efficiency", text: "Minimizes administrative burden of physical waste collection systems." },
        { title: "Scalable Solution", text: "Supports businesses with fluctuating packaging volumes." },
        { title: "Risk Mitigation", text: "Prevents penalties due to unmet plastic waste targets." },
      ],
      documentsTitle: "What documents needed for EPR for Plastic Waste Credit Transfer?",
      documents: [
        "EPR Registration Certificate",
        "Agreement with Authorized Recycler",
        "Credit Transfer Application",
        "Recycling Certificates",
        "Invoice for Credit Purchase",
        "Annual Sales and Target Calculation Data",
        "Return Filing Details",
        "Portal Transaction Records",
      ],
    },
    "legal-issues": {
      heading: "EPR for Plastic Waste Legal Issues",
      intro:
        "Legal support under Plastic Waste EPR includes handling show-cause notices, environmental compensation claims, compliance disputes, and regulatory proceedings. It ensures proper representation before authorities and assists in resolving non-compliance matters under plastic waste management rules.",
      whyTitle: "Why EPR for Plastic Waste Legal Issues is needed?",
      why: [
        { title: "Notice Response", text: "Provides structured replies to regulatory notices and enforcement actions." },
        { title: "Penalty Defense", text: "Assists in reducing or contesting environmental compensation liabilities." },
        { title: "Compliance Rectification", text: "Corrects reporting discrepancies and documentation errors." },
        { title: "Legal Representation", text: "Supports hearings and proceedings before environmental authorities." },
        { title: "Business Protection", text: "Prevents operational suspension or cancellation risks." },
        { title: "Risk Reduction", text: "Minimizes long-term legal and financial exposure." },
        { title: "Documentation Review", text: "Ensures filings comply with regulatory standards." },
        { title: "Regulatory Clarity", text: "Interprets legal provisions for informed business decisions." },
      ],
      documentsTitle: "What documents needed for EPR for Plastic Waste Legal Issues?",
      documents: [
        "EPR Registration Certificate",
        "Copy of Notice / Order",
        "Compliance Records",
        "Sales and Recycling Data",
        "Credit Transaction Records",
        "Previous Correspondence",
        "Company Incorporation Documents",
        "Authorization Letter / Board Resolution",
      ],
    },
    surrender: {
      heading: "EPR for Plastic Waste Surrender",
      intro:
        "The EPR licence surrender is a process that concerns those Plastic Producers, Importers, Brand Owners (PIBO)s planning for EPR plastic license surrender to CPCB.",
      lead: {
        title: "Clueless About the Process to Surrender EPR Plastic License?",
        sub: "Worry Not! Call us & get your EPR License Surrender process done easily",
        text: "ARKCA Corporate offers professional EPR consultation on simplifying the process of surrendering EPR License. Our consultation experts offer premium assistance on:",
        bullets: [
          "Complete the EPR Plastic License surrender form successfully",
          "Assisting with necessary guidance to gather required documents to surrender EPR Plastic License",
          "Submit required form and documents along with surrender confirmation form",
        ],
      },
      whyTitle: "What Is EPR License Surrender all about?",
      why: [
        { title: "Discontinuation of Plastic Operations", text: "When a company stops manufacturing, importing, or selling plastic products, maintaining an EPR licence is no longer required." },
        { title: "Transfer of Business Ownership", text: "If ownership of the business changes, the existing EPR licence may need to be surrendered so the new entity can apply for fresh registration with the Central Pollution Control Board." },
        { title: "Environmental Compliance Penalties", text: "Sometimes Environmental Compensation (EC) penalties may compel a startup or company to surrender the licence while implementing corrective compliance measures." },
      ],
      howTitle: "How to Initiate EPR Plastic Surrender Process?",
      how: [
        { title: "Law Regulation Awareness", text: "Before surrendering an EPR licence, applicants must understand applicable waste management rules and amendments covering plastic, battery, tyre, and other regulated waste categories." },
        { title: "Terms Conditions Understanding", text: "Applicants should carefully review the terms and conditions linked to their EPR certificate to ensure all compliance obligations are understood before initiating the surrender process." },
        { title: "Document Preparation Process", text: "Applicants must verify compliance records including EPR payment receipts, recycling target fulfillment, and detailed documentation of plastic waste categories handled before submitting a licence surrender request." },
        { title: "Business Details Verification", text: "Entities planning to surrender their EPR licence must provide accurate company details including business address, registration number, certificate number, and original issuance date." },
        { title: "Correct Form Identification", text: "Businesses must identify the correct surrender form required for EPR licence cancellation and ensure all sections are completed accurately to avoid delays or rejection." },
        { title: "Document Submission Procedure", text: "Applicants must submit the completed CPCB form along with supporting documents required for verification by the Central Pollution Control Board during the licence surrender process." },
      ],
      helpTitle: "How ARKCA Helps in EPR Plastic Waste License Surrender",
      helpIntro:
        "Surrendering an EPR Plastic Waste License requires proper documentation, compliance verification, and accurate submission through the CPCB system. Any errors or incomplete records can delay the process or result in rejection. ARKCA Corporate Solutions provides end-to-end support to ensure a smooth and compliant License surrender process.",
      help: [
        { title: "Regulatory Guidance", text: "Our experts help businesses understand the applicable Plastic Waste Management Rules and CPCB guidelines before initiating the surrender process." },
        { title: "Compliance Record Verification", text: "We review past EPR compliance records, recycling targets, and payment receipts to ensure that all regulatory obligations are fulfilled before surrender." },
        { title: "Document Preparation Assistance", text: "ARKCA assists in compiling and organising all required documents such as certificate details, business registration information, compliance records, and supporting declarations." },
        { title: "Accurate Form Identification & Filing", text: "Our team ensures that the correct CPCB surrender form is selected and filled accurately to avoid delays or rejection." },
        { title: "Submission & Follow-Up with Authorities", text: "We assist with the submission of surrender applications and coordinate with relevant authorities when required until the confirmation is received." },
        { title: "End-to-End Compliance Support", text: "From initial consultation to final confirmation, ARKCA ensures that the entire process is handled efficiently and in accordance with regulatory requirements." },
      ],
      documentsTitle: "What documents needed for EPR for Plastic Waste Surrender?",
      documents: [
        "EPR Registration Certificate",
        "Application for Surrender",
        "Undertaking Letter",
        "Sales Data (Till Closure Date)",
        "Compliance Report",
        "Credit Balance Statement",
        "Board Resolution",
        "Authorized Signatory ID Proof",
      ],
    },
  },
};

export function liveTask(streamSlug: string, task: TaskKey): LiveTask | undefined {
  return liveTasks[streamSlug]?.[task];
}

/** Extra copy for the stream overview page (/service/epr/{stream}/), from the live site. */
export type LiveStream = {
  whatIsEpr: { heading: string; paragraphs: string[]; listTitle?: string; list?: string[] };
  /** 16:9 image shown beside "What is EPR?". */
  image?: { src: string; alt: string };
  /** Overrides the stream's own heading for the obligations card. */
  obligationsTitle?: string;
  obligations?: { label: string; text: string }[];
  /** "Why it is needed" cards, for streams without task pages. */
  whyTitle?: string;
  why?: { title: string; text: string }[];
  services?: {
    key: TaskKey;
    title: string;
    /** Short line and keyword chips for the interactive support section. */
    summary?: string;
    keywords?: string[];
    intro?: string;
    listTitle?: string;
    list?: string[];
    outro?: string[];
    ctaLabel: string;
  }[];
};

const creditMechanism = {
  intro: "The Plastic EPR framework operates through a digital credit mechanism. Here's how it works:",
  list: [
    "Registered recyclers process eligible plastic waste",
    "EPR certificates are generated and uploaded to the CPCB portal",
    "Producers and brand owners purchase these certificates to meet their annual recycling targets",
  ],
  outro: [
    "Credits are category-specific and traceable through the portal. They cannot be double-counted or reused beyond validity.",
    "Strategic planning of credit procurement is essential to avoid compliance shortfalls and last-minute liabilities.",
  ],
};

export const liveStreams: Record<string, LiveStream> = {
  "e-waste": ewasteStream,
  "battery-waste": batteryStream,
  "tyre-waste": tyreStream,
  "used-oil": usedOilStream,
  "end-of-life-vehicle": elvStream,
  "solid-waste-management": swmStream,
  "non-ferrous-metal": nonFerrousStream,
  "packaging-and-sanitary-waste": packagingStream,
  "construction-and-demolition": cdStream,
  "plastic-waste": {
    image: { src: "/images/epr/plastic-waste.jpeg", alt: "Plastic packaging waste collected for recycling" },
    whatIsEpr: {
      heading: "What is EPR?",
      paragraphs: [
        "Extended Producer Responsibility (EPR) is a policy-based environmental regulation approach. It holds producers, Importers, and Brand Owners (PIBOs) accountable for their end-of-life products and the waste they generate.",
        "CPCB is the responsible body where all the EPR registrations of the businesses must take place. As per their regulations, all the PIBOs are expected to register, meet Sustainability targets, and provide traceable annual audits.",
      ],
    },
    obligations: [
      { label: "Register with the appropriate authority", text: "Complete EPR Plastic Registration through the applicable CPCB or State Pollution Control Board/Pollution Control Committee process." },
      { label: "Report plastic packaging data", text: "Declare the quantity and category of plastic packaging introduced into the market, as applicable." },
      { label: "Meet EPR targets", text: "Fulfil the prescribed recycling, reuse, and end-of-life disposal obligations relevant to the business category." },
      { label: "Obtain eligible EPR certificates", text: "Purchase or transfer certificates through the applicable portal mechanisms, where required, to meet relevant targets." },
      { label: "File annual returns", text: "Submit accurate compliance reports and maintain supporting documents for verification." },
    ],
    services: [
      {
        key: "registration",
        summary: "Register on the CPCB portal and declare your plastic packaging by category.", keywords: ["PIBO", "CPCB portal", "Packaging categories", "Application filing", "EPR certificate"],
        title: "EPR Registration for Plastic Waste",
        intro: "Register through the applicable CPCB or State Pollution Control Board process and declare your plastic packaging by category.",
        ctaLabel: "Get Registered Today",
      },
      {
        key: "compliance",
        summary: "Targets follow the plastic you placed on the market last financial year.", keywords: ["Annual targets", "Recycling", "Reuse", "End-of-life disposal", "Annual returns", "Audit records"],
        title: "EPR Compliance for Plastic Waste",
        intro: "Plastic EPR is target-driven. Obligated entities must meet annual recycling obligations based on the quantity of plastic packaging placed in the market during the previous financial year.",
        listTitle: "Compliance includes:",
        list: [
          "Meeting minimum recycling targets",
          "Ensuring reuse obligations (where applicable)",
          "Fulfilling end-of-life disposal requirements for non-recyclable plastics",
          "Filing annual returns on the CPCB portal",
          "Maintaining transaction and audit records",
        ],
        outro: [
          "Targets are progressive and vary depending on packaging category.",
          "Failure to meet obligations may result in environmental compensation as prescribed by CPCB guidelines.",
        ],
        ctaLabel: "Stay Compliant With ARKCA",
      },
      {
        key: "credit-transfer",
        summary: "Buy recycler-generated EPR certificates to meet your targets.", keywords: ["Registered recyclers", "EPR certificates", "Category-specific", "Traceable credits", "No double counting"],
        title: "EPR Credit Transfer for Plastic Waste",
        ...creditMechanism,
        ctaLabel: "Contact Us for Credit Transfer",
      },
      {
        key: "legal-issues",
        summary: "Misreporting or missed targets can bring action. We help you respond.", keywords: ["Environmental compensation", "Registration suspension", "Enforcement action", "Misreporting", "Category declarations"],
        title: "EPR Legal Issues for Plastic Waste",
        listTitle: "Non-compliance with Plastic EPR may lead to:",
        list: [
          "Environmental compensation charges",
          "Suspension or cancellation of EPR registration",
          "Regulatory scrutiny and enforcement action",
          "Operational and reputational risks",
        ],
        outro: [
          "CPCB monitors category declarations, recycling data, and credit utilization digitally. Misreporting or incorrect classification may trigger penalties.",
        ],
        ctaLabel: "For Legal Issues Call ARKCA",
      },
      {
        key: "surrender",
        summary: "Closing or restructuring? Clear what is pending, then apply to surrender.", keywords: ["Pending targets", "Returns filed", "Compensation cleared", "Amendment", "CPCB portal"],
        title: "EPR Surrender for Plastic Waste",
        intro: "If an entity ceases operations or changes business structure, it must apply for amendment or surrender of registration through the CPCB portal.",
        listTitle: "Before approval:",
        list: [
          "All pending targets must be fulfilled",
          "Returns must be filed",
          "Environmental compensation, if any, must be cleared",
        ],
        outro: ["Compliance history is verified before closure is granted."],
        ctaLabel: "Contact Us for EPR Surrender",
      },
    ],
  },
};













