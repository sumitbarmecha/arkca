import Link from "next/link";
import { Plus } from "lucide-react";

export type FaqItem = {
  question: string;
  answer: string;
  link?: { label: string; href: string };
};

/** Simple divided accordion (same look as FaqSimple). Native <details>, no client JS. */
export function FaqAccordion({ items }: { items: FaqItem[] }) {
  return (
    <div className="divide-y divide-line-2 border-y border-line-2">
      {items.map((item) => (
        <details key={item.question} className="group py-5">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-[16px] font-medium leading-6 text-brand [&::-webkit-details-marker]:hidden">
            {item.question}
            <Plus className="mt-0.5 size-5 shrink-0 text-brand transition-transform group-open:rotate-45" aria-hidden />
          </summary>
          <div className="mt-3 max-w-2xl text-[15px] leading-7 text-ink-3">
            <p>{item.answer}</p>
            {item.link ? (
              <Link href={item.link.href} className="mt-3 inline-block font-semibold !text-brand underline underline-offset-4">
                {item.link.label}
              </Link>
            ) : null}
          </div>
        </details>
      ))}
    </div>
  );
}
