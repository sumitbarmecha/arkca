import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EprTaskPage } from "@/components/service/EprTaskPage";
import { eprStreams, getStream } from "@/lib/epr";
import { taskContent, taskFromSlug, taskOrder, taskSlug } from "@/lib/epr-tasks";

type Props = { params: Promise<{ stream: string; task: string }> };

/** Only streams that have task pages on the live site. */
export const dynamicParams = false;

export function generateStaticParams() {
  return eprStreams
    .filter((s) => s.tasks)
    .flatMap((s) => taskOrder.map((k) => ({ stream: s.slug, task: taskSlug(s, k) })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { stream: slug, task: tslug } = await params;
  const stream = getStream(slug);
  const key = stream && taskFromSlug(stream, tslug);
  if (!stream || !key) return {};
  const label = taskContent[key].label;
  return {
    title: `EPR for ${stream.name}: ${label} | ARKCA Corporate`,
    description: `${stream.tasks?.[key] ?? ""} ARKCA handles ${label.toLowerCase()} for ${stream.name.toLowerCase()} EPR end to end.`,
    alternates: { canonical: `/service/epr/${stream.slug}/${tslug}/` },
  };
}

export default async function EprTaskRoute({ params }: Props) {
  const { stream: slug, task: tslug } = await params;
  const stream = getStream(slug);
  const key = stream && taskFromSlug(stream, tslug);
  if (!stream || !stream.tasks || !key) notFound();
  return <EprTaskPage stream={stream} task={key} />;
}
