import { businessServices } from "@/lib/business-setup";
import { customsServices } from "@/lib/customs-services";
import { eprStreams, taskHref, taskMeta } from "@/lib/epr";
import { hubs } from "@/lib/hubs";
import { groupInfo, licenceServices } from "@/lib/licences";
import { sso } from "@/lib/sso";

export type IndexKind = "hub" | "epr-stream" | "epr-task" | "licence" | "business" | "customs" | "freight" | "sso";

export type ServiceEntry = {
  path: string;
  /** Short display name. */
  name: string;
  /** Full page heading. */
  title: string;
  description: string;
  kind: IndexKind;
  /** Path of the parent page (hub or stream). */
  parent?: string;
  /** Section label used in llms.txt. */
  section: string;
};

/** One entry for every service page on the site. Feeds the sitemap, llms.txt and JSON-LD. */
export function serviceIndex(): ServiceEntry[] {
  const out: ServiceEntry[] = [];

  for (const h of hubs) {
    out.push({ path: h.path, name: h.name, title: h.h1, description: h.description, kind: "hub", section: "Service hubs" });
  }

  for (const s of eprStreams) {
    const path = `/service/epr/${s.slug}/`;
    out.push({
      path,
      name: `EPR for ${s.name}`,
      title: s.h1,
      description: s.description,
      kind: "epr-stream",
      parent: "/service/epr/",
      section: "EPR and environmental compliance",
    });
    if (s.tasks) {
      for (const t of taskMeta) {
        out.push({
          path: taskHref(s, t.key),
          name: `EPR for ${s.name}: ${t.label}`,
          title: `EPR for ${s.name}: ${t.label}`,
          description: `${s.tasks[t.key]} ARKCA handles ${t.label.toLowerCase()} for ${s.name.toLowerCase()} EPR end to end.`,
          kind: "epr-task",
          parent: path,
          section: "EPR and environmental compliance",
        });
      }
    }
  }

  out.push({
    path: sso.path,
    name: "SSO Registration",
    title: sso.h1,
    description: sso.description,
    kind: "sso",
    parent: "/service/epr/",
    section: "EPR and environmental compliance",
  });

  for (const s of licenceServices) {
    out.push({
      path: `${groupInfo(s.group).base}/${s.slug}/`,
      name: s.name,
      title: s.h1,
      description: s.description,
      kind: "licence",
      parent: `${groupInfo(s.group).base}/`,
      section: "Licences and certifications",
    });
  }
  for (const s of businessServices) {
    out.push({
      path: `${groupInfo("business").base}/${s.slug}/`,
      name: s.name,
      title: s.h1,
      description: s.description,
      kind: "business",
      parent: `${groupInfo("business").base}/`,
      section: "Business setup",
    });
  }
  for (const s of customsServices) {
    const g = s.group === "freight" ? "freight" : "customs";
    out.push({
      path: `${groupInfo(g).base}/${s.slug}/`,
      name: s.name,
      title: s.h1,
      description: s.description,
      kind: g,
      parent: `${groupInfo(g).base}/`,
      section: g === "freight" ? "Freight and authorisations" : "Import, customs and DGFT",
    });
  }
  return out;
}

/** Every indexable URL path on the site (home, static pages, services, blog posts). */
export const staticPaths = [
  "/",
  "/service/",
  "/about-arkca/",
  "/contact-us/",
  "/blogs/",
  "/frequently-asked-questions/",
  "/a-to-z-epr-series/",
  "/privacy-policy-of-arkca-corporate/",
  "/terms-and-conditions/",
];
