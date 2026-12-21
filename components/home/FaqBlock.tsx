import { FaqSimple } from "@/components/home/FaqSimple";
import type { FaqEntry } from "@/components/home/FaqExplorer";

type FaqBlockProps = {
  items: FaqEntry[];
  id?: string;
  eyebrow?: string;
  title?: string;
  intro?: string;
};

/**
 * Shared FAQ section used across the site (home, hubs, EPR streams and tasks, blogs).
 * Renders the simple FaqSimple layout. `eyebrow` is kept for compatibility and ignored.
 */
export function FaqBlock({
  items,
  id = "faq",
  title = "Frequently Asked Questions",
  intro = "Still have questions? Talk to the team and we will help.",
}: FaqBlockProps) {
  return <FaqSimple items={items} id={id} title={title} intro={intro} />;
}
