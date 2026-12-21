import type { MetadataRoute } from "next";
import { blogPosts, postHref } from "@/lib/blog";
import { serviceIndex, staticPaths } from "@/lib/service-index";
import { abs } from "@/lib/site";

export const dynamic = "force-static";

/**
 * Every public URL. No lastModified is set because the site has no real modified dates;
 * a made-up date is worse than none. Add one per page once content has a real edit date.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];
  const seen = new Set<string>();
  const add = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly") => {
    if (seen.has(path)) return;
    seen.add(path);
    entries.push({ url: abs(path), changeFrequency, priority });
  };

  add("/", 1, "weekly");
  for (const e of serviceIndex()) {
    const priority = e.kind === "hub" ? 0.9 : e.kind === "epr-task" ? 0.7 : 0.8;
    add(e.path, priority, "monthly");
  }
  for (const p of staticPaths) {
    const legal = p.includes("privacy") || p.includes("terms");
    add(p, legal ? 0.2 : p === "/blogs/" ? 0.7 : 0.6, legal ? "yearly" : "monthly");
  }
  for (const post of blogPosts) add(postHref(post), 0.6, "monthly");
  return entries;
}
