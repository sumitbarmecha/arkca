import type { FaqEntry } from "@/components/home/FaqExplorer";
import { founders } from "@/lib/about";
import { offices } from "@/lib/about-facts";
import { type BlogPost, blogPosts, postHref } from "@/lib/blog";
import { siteFaqs } from "@/lib/faq-page";
import { type EprStream, type TaskKey, taskHref } from "@/lib/epr";
import { taskContent, taskFaqs } from "@/lib/epr-tasks";
import { type Hub, hubGroups, hubs } from "@/lib/hubs";
import { type LicenceService, groupInfo, licenceFaqs } from "@/lib/licences";
import { hubFaqs, streamFaqs } from "@/lib/service-faqs";
import { sso, ssoFaqs } from "@/lib/sso";
import { consultationHref, contactDetails, socialLinks } from "@/lib/navigation";
import { type ServiceEntry, serviceIndex } from "@/lib/service-index";
import { SITE_URL, abs, brand, ids } from "@/lib/site";

/**
 * JSON-LD builders. Rules followed throughout:
 *  - every entity has a stable @id so pages can reference the Organization instead of repeating it;
 *  - only facts that are visible on the site or published by ARKCA are emitted
 *    (no ratings, prices, review counts or dates that the site does not state);
 *  - FAQPage data is built from the same arrays the page renders, so markup always matches content.
 */

export type Node = Record<string, unknown>;

export function graph(nodes: Node[]): Node {
  return { "@context": "https://schema.org", "@graph": nodes };
}

const country = { "@type": "Country", name: "India" };
const ref = (id: string) => ({ "@id": id });

/** Plain text of an FAQ answer, including its bullet list if it has one. */
function faqText(f: FaqEntry): string {
  return f.list?.length ? `${f.answer} ${f.list.join("; ")}.` : f.answer;
}

/* ---------- Organization, website, offices (global and home) ---------- */

export function organizationNode(): Node {
  return {
    "@type": ["Organization", "ProfessionalService"],
    "@id": ids.org,
    name: brand.name,
    alternateName: [brand.shortName, "ARKCA", brand.legalName],
    legalName: brand.legalName,
    url: `${SITE_URL}/`,
    description: brand.tagline,
    slogan: "Regulatory compliance made simple",
    logo: { "@type": "ImageObject", "@id": ids.logo, url: brand.logo, contentUrl: brand.logo },
    image: brand.logo,
    identifier: { "@type": "PropertyValue", propertyID: "CIN", value: brand.cin },
    email: contactDetails.email,
    telephone: "+91-9316631170",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Unit No. 501, Netaji Subhas Place, Plot No. B-2,3,4, Wazirpur District Centre",
      addressLocality: "New Delhi",
      addressRegion: "Delhi",
      postalCode: "110034",
      addressCountry: "IN",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer service",
        telephone: "+91-9316631170",
        email: contactDetails.email,
        areaServed: "IN",
        availableLanguage: ["English", "Hindi"],
      },
    ],
    areaServed: country,
    knowsAbout: brand.knowsAbout,
    sameAs: socialLinks.map((l) => l.href),
    founder: founders.map((f) => ref(ids.person(f.name))),
    location: offices.map((o) => ref(ids.office(o.city))),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "ARKCA regulatory services",
      itemListElement: hubs.map((h) => ({
        "@type": "OfferCatalog",
        name: h.h1,
        url: abs(h.path),
        itemListElement: [{ "@type": "Offer", itemOffered: { "@type": "Service", "@id": ids.service(h.path), name: h.h1 } }],
      })),
    },
    potentialAction: {
      "@type": "ReserveAction",
      name: "Book a consultation",
      target: { "@type": "EntryPoint", urlTemplate: consultationHref, actionPlatform: ["http://schema.org/DesktopWebPlatform", "http://schema.org/MobileWebPlatform"] },
    },
  };
}

export function websiteNode(): Node {
  return {
    "@type": "WebSite",
    "@id": ids.website,
    url: `${SITE_URL}/`,
    name: brand.name,
    alternateName: brand.shortName,
    description: brand.tagline,
    inLanguage: brand.locale,
    publisher: ref(ids.org),
  };
}

export function founderNodes(): Node[] {
  return founders.map((f) => ({
    "@type": "Person",
    "@id": ids.person(f.name),
    name: f.name,
    jobTitle: f.role,
    description: f.bio[0],
    worksFor: ref(ids.org),
    ...(f.image ? { image: abs(f.image) } : {}),
  }));
}

/** One ProfessionalService per office, linked to the parent organisation. */
export function officeNodes(): Node[] {
  return offices.map((o) => ({
    "@type": "ProfessionalService",
    "@id": ids.office(o.city),
    name: `${brand.name}, ${o.city}`,
    parentOrganization: ref(ids.org),
    url: abs("/contact-us/"),
    telephone: "+91-9316631170",
    email: contactDetails.email,
    image: brand.logo,
    address: {
      "@type": "PostalAddress",
      streetAddress: o.address,
      addressLocality: o.city,
      addressCountry: "IN",
    },
    hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(o.mapQuery)}`,
    areaServed: country,
  }));
}

/* ---------- Page-level nodes ---------- */

type Crumb = { name: string; path?: string };

export function breadcrumbNode(path: string, trail: Crumb[]): Node {
  return {
    "@type": "BreadcrumbList",
    "@id": ids.breadcrumb(path),
    itemListElement: trail.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: abs(c.path ?? path),
    })),
  };
}

export function webPageNode(opts: {
  path: string;
  type?: "WebPage" | "CollectionPage" | "AboutPage" | "ContactPage" | "FAQPage" | "ProfilePage";
  name: string;
  description: string;
  about?: string;
  mainEntity?: string;
  breadcrumb?: boolean;
  image?: string;
}): Node {
  return {
    "@type": opts.type ?? "WebPage",
    "@id": ids.page(opts.path),
    url: abs(opts.path),
    name: opts.name,
    description: opts.description,
    inLanguage: brand.locale,
    isPartOf: ref(ids.website),
    publisher: ref(ids.org),
    ...(opts.about ? { about: ref(opts.about) } : {}),
    ...(opts.mainEntity ? { mainEntity: ref(opts.mainEntity) } : {}),
    ...(opts.breadcrumb === false ? {} : { breadcrumb: ref(ids.breadcrumb(opts.path)) }),
    ...(opts.image ? { primaryImageOfPage: { "@type": "ImageObject", url: opts.image } } : {}),
  };
}

export function faqNode(path: string, items: FaqEntry[]): Node | null {
  if (!items.length) return null;
  return {
    "@type": "FAQPage",
    "@id": ids.faq(path),
    url: abs(path),
    inLanguage: brand.locale,
    isPartOf: ref(ids.page(path)),
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: faqText(f) },
    })),
  };
}

export function itemListNode(path: string, name: string, items: { name: string; path: string }[], suffix = "list"): Node {
  return {
    "@type": "ItemList",
    "@id": `${abs(path)}#${suffix}`,
    name,
    numberOfItems: items.length,
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      url: abs(it.path),
    })),
  };
}

/* ---------- Services ---------- */

const byPath = () => new Map(serviceIndex().map((e) => [e.path, e]));

/** Home > Services > hub > (stream) > page. Matches the visible breadcrumbs. */
export function serviceTrail(entry: ServiceEntry): Crumb[] {
  const map = byPath();
  const chain: ServiceEntry[] = [];
  for (let e: ServiceEntry | undefined = entry; e; e = e.parent ? map.get(e.parent) : undefined) chain.unshift(e);
  return [
    { name: "Home", path: "/" },
    { name: "Services", path: "/service/" },
    ...chain.map((e) => ({ name: e.kind === "hub" ? e.name : e.name, path: e.path })),
  ];
}

export function serviceNode(
  entry: ServiceEntry,
  opts: { properties?: [string, string][]; audience?: string[]; serviceType?: string; image?: string } = {},
): Node {
  const parent = entry.parent ? byPath().get(entry.parent) : undefined;
  return {
    "@type": "Service",
    "@id": ids.service(entry.path),
    name: entry.title,
    alternateName: entry.name,
    url: abs(entry.path),
    description: entry.description,
    serviceType: opts.serviceType ?? entry.name,
    category: entry.section,
    provider: ref(ids.org),
    areaServed: country,
    inLanguage: brand.locale,
    mainEntityOfPage: ref(ids.page(entry.path)),
    ...(parent ? { isRelatedTo: ref(ids.service(parent.path)) } : {}),
    ...(opts.audience?.length ? { audience: { "@type": "Audience", audienceType: opts.audience.join(", ") } } : {}),
    ...(opts.image ? { image: opts.image } : {}),
    ...(opts.properties?.length
      ? { additionalProperty: opts.properties.map(([name, value]) => ({ "@type": "PropertyValue", name, value })) }
      : {}),
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: abs(entry.path),
      servicePhone: { "@type": "ContactPoint", telephone: "+91-9316631170", contactType: "customer service" },
      availableLanguage: ["English", "Hindi"],
    },
    potentialAction: {
      "@type": "ReserveAction",
      name: "Book a consultation",
      target: { "@type": "EntryPoint", urlTemplate: consultationHref },
    },
  };
}

/** Full graph for a service page: page, breadcrumb, service, FAQs. */
export function servicePageGraph(
  entry: ServiceEntry,
  faqs: FaqEntry[],
  opts: Parameters<typeof serviceNode>[1] = {},
): Node {
  const faq = faqNode(entry.path, faqs);
  return graph([
    webPageNode({
      path: entry.path,
      name: entry.title,
      description: entry.description,
      about: ids.service(entry.path),
      mainEntity: ids.service(entry.path),
      image: opts.image,
    }),
    breadcrumbNode(entry.path, serviceTrail(entry)),
    serviceNode(entry, opts),
    ...(faq ? [faq] : []),
  ]);
}

/** Hub pages: a collection of the services below them. */
export function hubPageGraph(
  entry: ServiceEntry,
  children: { name: string; path: string }[],
  faqs: FaqEntry[],
  audience: string[],
): Node {
  const faq = faqNode(entry.path, faqs);
  return graph([
    webPageNode({
      path: entry.path,
      type: "CollectionPage",
      name: entry.title,
      description: entry.description,
      about: ids.service(entry.path),
      mainEntity: `${abs(entry.path)}#list`,
    }),
    breadcrumbNode(entry.path, serviceTrail(entry)),
    serviceNode(entry, { audience }),
    itemListNode(entry.path, `${entry.title}: services`, children),
    ...(faq ? [faq] : []),
  ]);
}

/* ---------- Blog ---------- */

export function articleGraph(post: BlogPost): Node {
  const path = postHref(post);
  const image = post.remoteImage ?? abs(post.image);
  const words = post.blocks.reduce((n, b) => {
    if (b.type === "ul") return n + b.items.join(" ").split(/\s+/).length;
    return n + b.text.split(/\s+/).length;
  }, 0);
  const faq = faqNode(
    path,
    post.faqs.map((f) => ({ question: f.question, answer: f.answer })),
  );
  return graph([
    webPageNode({ path, name: post.title, description: post.excerpt, mainEntity: `${abs(path)}#article`, image }),
    breadcrumbNode(path, [
      { name: "Home", path: "/" },
      { name: "Insights", path: "/blogs/" },
      { name: post.title, path },
    ]),
    {
      "@type": "BlogPosting",
      "@id": `${abs(path)}#article`,
      headline: post.title,
      description: post.excerpt,
      image: [image],
      url: abs(path),
      mainEntityOfPage: ref(ids.page(path)),
      articleSection: post.category,
      inLanguage: brand.locale,
      wordCount: words,
      author: ref(ids.org),
      publisher: ref(ids.org),
      isPartOf: { "@type": "Blog", "@id": `${abs("/blogs/")}#blog`, name: "ARKCA Insights", url: abs("/blogs/") },
    },
    ...(faq ? [faq] : []),
  ]);
}

/* ---------- Page-type wrappers used by the page components ---------- */

function entryFor(path: string): ServiceEntry {
  const e = byPath().get(path);
  if (!e) throw new Error(`schema: no service entry for ${path}`);
  return e;
}

/** Licence, business setup, customs and freight pages (one template). */
export function licenceSchema(s: LicenceService): Node {
  const entry = entryFor(`${groupInfo(s.group).base}/${s.slug}/`);
  const properties: [string, string][] = [
    ["Key terms", s.keywords.join(", ")],
    ["Why it matters", s.why.map((w) => w.title).join("; ")],
  ];
  if (s.documents.length) properties.push(["Documents generally required", s.documents.join("; ")]);
  return servicePageGraph(entry, licenceFaqs(s), { properties, image: undefined });
}

export function streamSchema(stream: EprStream): Node {
  const entry = entryFor(`/service/epr/${stream.slug}/`);
  const properties: [string, string][] = [
    ["Applies to", stream.appliesTo],
    ["Governing rules", stream.rules],
    ["Regulating authority", stream.authority],
    [stream.whatIs.obligationsTitle, stream.whatIs.obligations.join("; ")],
  ];
  if (stream.types?.length) properties.push([stream.typesTitle ?? "Categories", stream.types.map((t) => t.name).join("; ")]);
  if (stream.documents?.length) properties.push(["Documents generally required", stream.documents.join("; ")]);
  return servicePageGraph(entry, streamFaqs(stream), { properties, serviceType: `EPR registration and compliance: ${stream.name}` });
}

export function taskSchema(stream: EprStream, key: TaskKey): Node {
  const entry = entryFor(taskHref(stream, key));
  const label = taskContent[key].label;
  return servicePageGraph(entry, taskFaqs(stream, key), {
    properties: [
      ["Waste stream", stream.name],
      ["Governing rules", stream.rules],
      ["Regulating authority", stream.authority],
    ],
    serviceType: `EPR ${label.toLowerCase()}: ${stream.name}`,
  });
}

export function hubSchema(hub: Hub): Node {
  const children = hubGroups(hub).flatMap((g) => g.links.map((l) => ({ name: l.label, path: l.href })));
  return hubPageGraph(entryFor(hub.path), children, hubFaqs(hub), hub.audience);
}

export function ssoSchema(): Node {
  return servicePageGraph(entryFor(sso.path), ssoFaqs(), {
    properties: sso.facts.map(([k, v]) => [k, v] as [string, string]),
    serviceType: "SSO registration for the CPCB common EPR portal",
  });
}

/** Simple informational pages: about, contact, FAQ, legal, publications, insights index. */
export function infoPageGraph(opts: {
  path: string;
  type?: Parameters<typeof webPageNode>[0]["type"];
  name: string;
  description: string;
  trailName: string;
  extra?: Node[];
  about?: string;
}): Node {
  return graph([
    webPageNode({ path: opts.path, type: opts.type, name: opts.name, description: opts.description, about: opts.about }),
    breadcrumbNode(opts.path, [{ name: "Home", path: "/" }, { name: opts.trailName, path: opts.path }]),
    ...(opts.extra ?? []),
  ]);
}
/* ---------- Fixed pages ---------- */

export const aboutSchema = () =>
  infoPageGraph({
    path: "/about-arkca/",
    type: "AboutPage",
    name: "About ARKCA Corporate Solutions",
    description:
      "ARKCA Corporate Solutions helps organisations simplify regulatory processes, meet legal requirements and stay ahead of evolving regulations. Offices in Delhi, Mumbai, Kolkata and Guwahati.",
    trailName: "About ARKCA",
    about: ids.org,
    extra: officeNodes(),
  });

export const contactSchema = () =>
  infoPageGraph({
    path: "/contact-us/",
    type: "ContactPage",
    name: "Contact ARKCA Corporate",
    description:
      "Send an enquiry to ARKCA Corporate Solutions. Email, call, book a consultation or visit one of our four offices.",
    trailName: "Contact us",
    about: ids.org,
    extra: officeNodes(),
  });

export const servicesIndexSchema = () =>
  infoPageGraph({
    path: "/service/",
    type: "CollectionPage",
    name: "Our Services | ARKCA Corporate Solutions",
    description:
      "EPR, licences and certifications, business setup, and import and customs services from ARKCA Corporate Solutions.",
    trailName: "Services",
    extra: [
      itemListNode(
        "/service/",
        "ARKCA service areas",
        hubs.map((h) => ({ name: h.h1, path: h.path })),
      ),
    ],
  });

export const insightsIndexSchema = () =>
  infoPageGraph({
    path: "/blogs/",
    type: "CollectionPage",
    name: "Insights | ARKCA Corporate",
    description: "Plain-language updates on EPR, imports and registrations from ARKCA Corporate.",
    trailName: "Insights",
    extra: [itemListNode("/blogs/", "ARKCA insights", blogPosts.map((p) => ({ name: p.title, path: postHref(p) })))],
  });

export const faqPageSchema = () =>
  infoPageGraph({
    path: "/frequently-asked-questions/",
    type: "WebPage",
    name: "Frequently Asked Questions | ARKCA Corporate",
    description:
      "Answers to the most asked questions about EPR, imports and customs, product approvals, export registrations and business credentials.",
    trailName: "Frequently asked questions",
    extra: [faqNode("/frequently-asked-questions/", siteFaqs)!],
  });

export const publicationsSchema = () =>
  infoPageGraph({
    path: "/a-to-z-epr-series/",
    type: "CollectionPage",
    name: "A to Z EPR Series | ARKCA Corporate",
    description: "ARKCA's video series on Extended Producer Responsibility (EPR), from the basics to compliance.",
    trailName: "A to Z EPR Series",
    about: ids.org,
  });