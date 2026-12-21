import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LicencePage } from "@/components/service/LicencePage";
import { customsServices, getCustomsService } from "@/lib/customs-services";
import { customsBase } from "@/lib/licences";

type Props = { params: Promise<{ service: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return customsServices.filter((s) => s.group === "customs").map((s) => ({ service: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { service } = await params;
  const s = getCustomsService("customs", service);
  if (!s) return {};
  return {
    title: s.metaTitle,
    description: s.description,
    alternates: { canonical: `${customsBase}/${s.slug}/` },
  };
}

export default async function CustomsServiceRoute({ params }: Props) {
  const { service } = await params;
  const s = getCustomsService("customs", service);
  if (!s) notFound();
  return <LicencePage service={s} />;
}
