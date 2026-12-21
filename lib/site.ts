/**
 * Site-wide constants for SEO, JSON-LD, sitemap and llms.txt.
 * Set NEXT_PUBLIC_SITE_URL at build time if the production domain differs.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://arkcacorporate.com").replace(/\/$/, "");

/** Absolute URL for a site path such as "/service/epr/". */
export function abs(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export const ids = {
  org: `${SITE_URL}/#organization`,
  website: `${SITE_URL}/#website`,
  logo: `${SITE_URL}/#logo`,
  office: (city: string) => `${SITE_URL}/#office-${city.toLowerCase().replace(/[^a-z]+/g, "-")}`,
  person: (name: string) => `${SITE_URL}/about-arkca/#${name.toLowerCase().replace(/[^a-z]+/g, "-")}`,
  page: (path: string) => `${abs(path)}#webpage`,
  service: (path: string) => `${abs(path)}#service`,
  breadcrumb: (path: string) => `${abs(path)}#breadcrumb`,
  faq: (path: string) => `${abs(path)}#faq`,
};

export const brand = {
  name: "ARKCA Corporate Solutions",
  shortName: "ARKCA Corporate",
  legalName: "Arkca Corporate Solutions Private Limited",
  /** Corporate Identity Number, as stated in the published privacy policy. */
  cin: "U74999DL2021PTC378585",
  tagline: "Regulatory compliance and business support for registrations, certifications and environmental compliance in India.",
  logo: "https://arkcacorporate.com/wp-content/uploads/2025/11/logo-transparent-New.png",
  locale: "en-IN",
  /** Topics the business is an authority on. Used for knowsAbout and llms.txt. */
  knowsAbout: [
    "Extended Producer Responsibility (EPR)",
    "CPCB EPR registration",
    "Plastic waste management rules",
    "E-waste management rules",
    "Battery waste management rules",
    "BIS CRS certification",
    "WPC and ETA approval",
    "FSSAI licence",
    "IEC registration",
    "DGFT and customs compliance",
    "Company, LLP and OPC formation",
    "GST and ROC compliance",
  ],
};
