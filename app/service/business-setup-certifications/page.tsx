import type { Metadata } from "next";
import { HubPage } from "@/components/service/HubPage";
import { getHub } from "@/lib/hubs";

const hub = getHub("business-setup-certifications")!;

export const metadata: Metadata = {
  title: hub.metaTitle,
  description: hub.description,
  alternates: { canonical: hub.path },
};

export default function BusinessSetupHubRoute() {
  return <HubPage hub={hub} />;
}
