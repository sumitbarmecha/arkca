import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LicencePage } from "@/components/service/LicencePage";
import { businessServices, getBusinessService } from "@/lib/business-setup";
import { businessBase } from "@/lib/licences";

type Props = { params: Promise<{ service: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return businessServices.map((s) => ({ service: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { service } = await params;
  const s = getBusinessService(service);
  if (!s) return {};
  return {
    title: s.metaTitle,
    description: s.description,
    alternates: { canonical: `${businessBase}/${s.slug}/` },
  };
}

export default async function BusinessSetupRoute({ params }: Props) {
  const { service } = await params;
  const s = getBusinessService(service);
  if (!s) notFound();
  return <LicencePage service={s} />;
}
