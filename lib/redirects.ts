/**
 * Legacy WordPress URL -> new URL map. These are HYPOTHESES from ARKCA_URL_SEO_MIGRATION.md,
 * NOT approved by the client / SEO lead. Review in ARKCA_ASSUMPTIONS_AND_CLIENT_INPUTS.md before launch.
 */
type R = { source: string; destination: string; permanent: true };

const epr: Record<string, string> = {
  "epr-for-plastic-waste": "plastic-waste",
  "epr-for-used-oil": "used-oil",
  "epr-for-e-waste": "e-waste",
  "epr-for-battery-waste": "battery-waste",
  "epr-for-tyre-waste": "tyre-waste",
  "epr-for-elv": "end-of-life-vehicle",
  "epr-for-solid-waste-management": "solid-waste-management",
  "epr-for-non-ferrous-metal": "non-ferrous-metal",
  "epr-for-packaging-and-sanitary-waste": "packaging-and-sanitary-waste",
  "epr-for-construction-and-demolition": "construction-and-demolition",
};
const certs = ["trade-license","trade-mark","scomet","lmpc","bis-crs","wpc-eta","wpc","cdsco","cepa","mpeda","apeda","sims-pims-aims-cims","msme-certification","dsc","spice-board-registration","iso-certification","tds-filing-registration-and-compliance","fssai-registration-and-compliance"];
const biz = ["rcmc","company-formation","one-person-company","llp-formation","iec-registration-and-compliance","roc-compliance","gst-registration-and-compliance","dpiit-startup-registration"];
const other = ["ice-gate","ice-gate-modification","iec-renewal","adcode","noc-for-dgft-steel-import-moefcc"];

const r = (s: string, d: string): R => ({ source: `/${s}/`, destination: `/${d}/`, permanent: true });

export const legacyRedirects: R[] = [
  ...Object.entries(epr).map(([o, n]) => r(`epr-certification-and-compliance/${o}`, `service/epr/${n}`)),
  ...certs.map((s) => r(`certificate-and-compliance/${s}`, `service/certification-and-compliances/${s}`)),
  ...biz.map((s) => r(`business-setup/${s}`, `service/business-setup-certifications/${s}`)),
  // Unconfirmed: IEC modification lives under other certification services.
  r("business-setup/iec-modification", "service/other-certification-services/iec-modification"),
  ...other.map((s) => r(`other-service/${s}`, `service/other-certification-services/${s}`)),
];
