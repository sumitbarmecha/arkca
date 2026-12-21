/**
 * Analytics layer. Everything goes to window.dataLayer; Google Tag Manager decides what
 * reaches GA4 or any other tool. No analytics ID is hard-coded in the app.
 * Event and parameter names are documented in ARKCA_ANALYTICS_GTM.md.
 */

export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID ?? "";

type Params = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

/** Push an event to the dataLayer. Safe to call before GTM has loaded, and on the server. */
export function track(event: string, params: Params = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer ?? [];
  const clean = Object.fromEntries(Object.entries(params).filter(([, v]) => v !== undefined && v !== ""));
  window.dataLayer.push({ event, ...clean });
}

export type PageMeta = {
  page_type: string;
  content_group: string;
  service_slug?: string;
};

/** Classify a path so reports can be sliced by page type and section. */
export function pageMeta(pathname: string): PageMeta {
  const p = pathname.endsWith("/") ? pathname : `${pathname}/`;
  const seg = p.split("/").filter(Boolean);

  if (p === "/") return { page_type: "home", content_group: "Home" };
  if (p === "/service/") return { page_type: "service_index", content_group: "Services" };
  if (p === "/sso-common-epr-portal/") return { page_type: "service_detail", content_group: "EPR", service_slug: "sso" };

  if (seg[0] === "service") {
    const section = seg[1];
    const group =
      section === "epr"
        ? "EPR"
        : section === "certification-and-compliances"
          ? "Licences and certifications"
          : section === "business-setup-certifications"
            ? "Business setup"
            : section === "other-certification-services"
              ? "Import and customs"
              : section === "other-services"
                ? "Freight and authorisations"
                : "Services";
    if (seg.length === 2) return { page_type: "service_hub", content_group: group };
    if (section === "epr" && seg.length === 3) return { page_type: "epr_stream", content_group: group, service_slug: seg[2] };
    if (section === "epr" && seg.length >= 4) return { page_type: "epr_task", content_group: group, service_slug: `${seg[2]}/${seg[3]}` };
    return { page_type: "service_detail", content_group: group, service_slug: seg[2] };
  }
  if (seg[0] === "blogs") {
    return seg.length === 1
      ? { page_type: "insights_index", content_group: "Insights" }
      : { page_type: "article", content_group: "Insights", service_slug: seg[1] };
  }
  const named: Record<string, PageMeta> = {
    "about-arkca": { page_type: "about", content_group: "Company" },
    "contact-us": { page_type: "contact", content_group: "Company" },
    "frequently-asked-questions": { page_type: "faq", content_group: "Help" },
    "a-to-z-epr-series": { page_type: "publications", content_group: "Insights" },
    "privacy-policy-of-arkca-corporate": { page_type: "legal", content_group: "Legal" },
    "terms-and-conditions": { page_type: "legal", content_group: "Legal" },
  };
  return named[seg[0]] ?? { page_type: "other", content_group: "Other" };
}
