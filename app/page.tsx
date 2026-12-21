import { AboutSection } from "@/components/home/AboutSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { FaqSection, homeFaqs } from "@/components/home/FaqSection";
import { HomeHero } from "@/components/home/HomeHero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { InsightsSection } from "@/components/home/InsightsSection";
import { ServicesOverview } from "@/components/home/ServicesOverview";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";

import type { Metadata } from "next";
import { hubs } from "@/lib/hubs";
import { faqNode, graph, itemListNode, officeNodes, webPageNode } from "@/lib/schema";
import { brand, ids } from "@/lib/site";

const homeTitle = "ARKCA Corporate | EPR, Licences, Business Setup and Customs Compliance in India";

export const metadata: Metadata = {
  title: homeTitle,
  description: brand.tagline,
  alternates: { canonical: "/" },
};

const homeSchema = graph([
  webPageNode({
    path: "/",
    type: "WebPage",
    name: homeTitle,
    description: brand.tagline,
    about: ids.org,
    mainEntity: ids.org,
    breadcrumb: false,
  }),
  ...officeNodes(),
  itemListNode(
    "/",
    "ARKCA service areas",
    hubs.map((h) => ({ name: h.h1, path: h.path })),
    "services",
  ),
  faqNode("/", homeFaqs)!,
]);

export default function HomePage() {
  return (
    <main id="content" className="bg-canvas">
      <JsonLd id="schema-home" data={homeSchema} />
      <HomeHero />
      <ServicesOverview />
      <HowItWorks />
      <AboutSection />
      <TestimonialsSection />
      <FaqSection />
      <InsightsSection />
    </main>
  );
}
