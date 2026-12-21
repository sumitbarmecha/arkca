import type { FaqEntry } from "@/components/home/FaqExplorer";

/**
 * /frequently-asked-questions/ — the 28 live questions, grouped by topic and lightly reworded.
 * Nothing added beyond what the live page says.
 */
const t = (topic: string, rows: [string, string][]): FaqEntry[] =>
  rows.map(([question, answer]) => ({ topic, question, answer }));

export const siteFaqs: FaqEntry[] = [
  ...t("EPR", [
    [
      "What is EPR registration?",
      "Extended Producer Responsibility (EPR) registration is a mandatory authorisation from CPCB for businesses dealing in plastic waste, e-waste, battery waste, tyre waste and used oil. It ensures responsible collection, recycling and disposal under environmental regulations.",
    ],
    [
      "Who needs EPR registration?",
      "Manufacturers, importers, brand owners, producers and recyclers dealing in regulated waste categories must register on the CPCB EPR portal.",
    ],
    [
      "What happens if EPR compliance is not maintained?",
      "Non-compliance may lead to environmental compensation, penalties, cancellation of registration and restrictions on business operations.",
    ],
    [
      "Does ARKCA assist with annual EPR compliance?",
      "Yes. Services include registration, return filing, target fulfilment support, credit management and legal assistance.",
    ],
  ]),
  ...t("Imports and customs", [
    [
      "What are SIMS, PIMS, AIMS and CIMS?",
      "These are import monitoring systems run by DGFT for product categories such as steel, paper, aluminium and copper, to track import data.",
    ],
    [
      "Who needs these registrations?",
      "Importers dealing in product categories notified under DGFT regulations must obtain the respective monitoring registration.",
    ],
    [
      "Is the registration mandatory before import?",
      "Yes. Registration under the applicable monitoring system must be completed before import documents are filed.",
    ],
    [
      "What is an AD Code?",
      "Authorised Dealer (AD) Code registration links a company's bank account with Customs for export transactions.",
    ],
  ]),
  ...t("Product approvals", [
    [
      "What is LMPC certification?",
      "Legal Metrology Packaged Commodity (LMPC) registration is mandatory for importers and packers selling pre-packaged goods in India.",
    ],
    [
      "Who needs LMPC?",
      "Importers, manufacturers and packers dealing in packaged commodities must obtain LMPC approval.",
    ],
    [
      "What is CDSCO approval?",
      "CDSCO registration is required to import or manufacture drugs, cosmetics and medical devices in India.",
    ],
    [
      "Is it mandatory for medical device imports?",
      "Yes. Notified medical devices need CDSCO approval before import or sale.",
    ],
    [
      "What is WPC approval?",
      "WPC approval from the Wireless Planning & Coordination Wing is required to import wireless-enabled products into India.",
    ],
    [
      "What is ETA certification?",
      "Equipment Type Approval (ETA) certifies wireless products that operate on de-licensed frequency bands.",
    ],
    [
      "What is BIS-CRS?",
      "The Bureau of Indian Standards Compulsory Registration Scheme (CRS) is required for certain electronics and IT products before they are sold in India.",
    ],
    [
      "Who needs BIS registration?",
      "Manufacturers and importers of notified electronic products must obtain BIS certification.",
    ],
  ]),
  ...t("Export registrations", [
    [
      "What is APEDA registration?",
      "APEDA registration is required for exporters of agricultural and processed food products.",
    ],
    ["What is MPEDA registration?", "MPEDA registration is mandatory for exporters of marine products."],
    [
      "Who requires Spice Board registration?",
      "Exporters dealing in spices must obtain registration from the Spices Board of India.",
    ],
    [
      "What is SCOMET authorisation?",
      "SCOMET approval is required to export sensitive goods listed under the DGFT SCOMET categories.",
    ],
  ]),
  ...t("Business credentials", [
    [
      "What is a Trade License?",
      "A Trade License is issued by the local municipal authority and allows a business to operate legally within a specific jurisdiction.",
    ],
    [
      "Why is it required?",
      "It ensures the business follows local safety, health and municipal regulations.",
    ],
    [
      "Why register a trade mark?",
      "Trade mark registration protects your brand identity and gives you exclusive legal rights over logos, names and symbols.",
    ],
    [
      "How long does trade mark protection last?",
      "A trade mark registration in India is valid for 10 years and can be renewed indefinitely.",
    ],
    [
      "What is ISO certification?",
      "ISO certification confirms that a company meets international quality management standards such as ISO 9001.",
    ],
    [
      "Is ISO mandatory?",
      "ISO is generally voluntary, but it is often needed for tenders, exports and corporate credibility.",
    ],
    [
      "Does ARKCA handle GST compliance?",
      "Yes. Services include GST registration, return filing, advisory and compliance management.",
    ],
  ]),
];
