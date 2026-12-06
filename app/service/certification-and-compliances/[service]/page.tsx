import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LicencePage } from "@/components/service/LicencePage";
import { getLicence, licenceBase, licenceServices } from "@/lib/licences";

type Props = { params: Promise<{ service: string }> };

/** Only services that exist on the live site and have been built. */
export const dynamicParams = false;

export function generateStaticParams() {
  return licenceServices.map((s) => ({ service: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { service } = await params;
  const s = getLicence(service);
  if (!s) return {};
  return {
    title: s.metaTitle,
    description: s.description,
    alternates: { canonical: `${licenceBase}/${s.slug}/` },
  };
}

export default async function LicenceRoute({ params }: Props) {
  const { service } = await params;
  const s = getLicence(service);
  if (!s) notFound();
  return <LicencePage service={s} />;
}
