/**
 * Facts for the About page and home About section.
 * Source: https://arkcacorporate.com/contact-us/ (offices, contact, response time) and the
 * service menu on the same site (counts of services). Photos come from the live About page.
 */

/** Photos from the live ARKCA site, stored in /public/images/about. */
export const aboutImages = {
  office: {
    src: "/images/about/office.jpg",
    alt: "The ARKCA Group sign lit up on the wall of the reception area",
  },
  recycling: {
    src: "/images/about/plastic-waste.jpeg",
    alt: "Plastic bottles in a waste bin, the kind of waste EPR rules cover",
  },
  rajesh: {
    src: "/images/about/rajesh.png",
    alt: "Rajesh Agarwal, Founder and Managing Partner",
  },
} as const;

export const aboutStats = [
  { value: "4", label: "Offices", note: "Delhi, Mumbai, Kolkata and Guwahati" },
  { value: "11", label: "EPR services", note: "From plastic and e-waste to ELV and C&D" },
  { value: "20", label: "Certificates and licences", note: "BIS, FSSAI, ISO, WPC, APEDA and more" },
  { value: "24h", label: "Reply promise", note: "Send an enquiry and we get back within 24 hours" },
] as const;

export type Office = { city: string; address: string; mapQuery: string };

export const offices: Office[] = [
  {
    city: "New Delhi",
    address:
      "Unit No. 501, Netaji Subhas Place, Plot No. B-2,3,4, Wazirpur District Centre, West Delhi, Delhi 110034",
    mapQuery: "Netaji Subhas Place Wazirpur District Centre New Delhi 110034",
  },
  {
    city: "Mumbai",
    address:
      "5C-3, 5th Floor, C Wing, Gundecha Enclave, Kherani Road, Sakinaka, Andheri East, Mumbai 400072",
    mapQuery: "Gundecha Enclave Kherani Road Sakinaka Mumbai 400072",
  },
  {
    city: "Kolkata",
    address: "Ecospace Business Park, Block 4A, 6th Floor, Kolkata 700156",
    mapQuery: "Ecospace Business Park Block 4A Kolkata 700156",
  },
  {
    city: "Guwahati",
    address: "Debatoshi Commercial Complex, 3rd Floor, ABC, G.S. Road, Guwahati, Assam 781005",
    mapQuery: "Debatoshi Commercial Complex G.S. Road Guwahati 781005",
  },
];

export type Pillar = {
  title: string;
  text: string;
  href: string;
  tone: "mint" | "sky" | "lavender" | "peach";
  items: string[];
};

export const pillars: Pillar[] = [
  {
    title: "EPR certification and compliance",
    text: "Registration, compliance, credit transfer, legal support and surrender across waste streams.",
    href: "/service/epr/",
    tone: "mint",
    items: [
      "Plastic waste",
      "E-waste",
      "Battery waste",
      "Tyre waste",
      "Used oil",
      "ELV",
      "Solid waste",
      "Non-ferrous metal",
      "Packaging and sanitary waste",
      "C&D waste",
      "SSO registration",
    ],
  },
  {
    title: "Certificates and compliance",
    text: "Product, food, export and business certificates your goods and operations depend on.",
    href: "/service/certification-and-compliances/",
    tone: "lavender",
    items: ["BIS CRS", "FSSAI", "ISO", "WPC and WPC-ETA", "LMPC", "CDSCO", "APEDA", "MPEDA", "CAPEXIL", "EEPC", "Trade mark", "DSC"],
  },
  {
    title: "Business setup",
    text: "Getting a company registered and the filings that follow, handled in one place.",
    href: "/service/business-setup-certifications/",
    tone: "sky",
    items: ["Company formation", "LLP formation", "One person company", "DPIIT startup", "GST", "ROC compliance", "IEC", "RCMC"],
  },
  {
    title: "Import and customs",
    text: "DGFT and customs registrations, modifications and approvals for trading across borders.",
    href: "/service/other-services/",
    tone: "peach",
    items: ["ICEGATE", "Advance authorisation", "AD code", "IEC renewal", "IEC modification", "DGFT, steel and MoEFCC NOC"],
  },
];
