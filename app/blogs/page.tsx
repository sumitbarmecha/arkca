import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { insightsIndexSchema } from "@/lib/schema";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BlogCard } from "@/components/blog/BlogCard";
import { BlogCover } from "@/components/blog/BlogCover";
import { Container } from "@/components/ui/Container";
import { blogCategories, blogPosts, postHref } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Insights | ARKCA Corporate",
  description:
    "Plain-language updates on EPR, imports and registrations from ARKCA Corporate.",
  alternates: { canonical: "/blogs/" },
};

type Props = { searchParams: Promise<{ category?: string }> };

export default async function BlogsPage({ searchParams }: Props) {
  // Static export (GitHub Pages) cannot read searchParams. Category tabs still work on Cloudflare.
  const requested =
    process.env.GITHUB_PAGES === "true" ? undefined : (await searchParams).category;
  // Only categories that have posts become tabs; unknown ?category= values fall back to All.
  const categories = blogCategories(blogPosts);
  const tabs = [{ name: "All", count: blogPosts.length }, ...categories];
  const active = categories.some((c) => c.name === requested) ? (requested as string) : "All";
  const filtered =
    active === "All" ? blogPosts : blogPosts.filter((post) => post.category === active);
  const [featured, ...rest] = filtered;

  return (
    <main id="content" className="bg-canvas">
      <JsonLd data={insightsIndexSchema()} />
      <section className="py-12 md:py-16">
        <Container>
          <header className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-line-2 bg-white px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-3">
              <span className="size-1.5 rounded-full bg-mid shadow-[0_0_0_4px_color-mix(in_srgb,var(--c-mid)_18%,transparent)]" />
              Insights
            </p>
            <h1 className="font-display mt-5 text-[1.75rem] font-bold leading-[1.08] tracking-[-0.03em] text-brand sm:text-5xl">
              Stay ahead of every notice and deadline
            </h1>
            <p className="mt-4 text-base leading-7 text-ink-4">
              Plain-language updates on EPR, imports and registrations, written for the people who
              have to act on them.
            </p>
          </header>

          {featured ? (
            <article className="mt-10 grid items-center gap-8 rounded-[1.75rem] border border-line bg-white p-4 shadow-[0_18px_40px_-32px_color-mix(in_srgb,var(--color-primary)_45%,transparent)] md:p-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
              <div className="order-2 px-1 py-2 lg:order-1 lg:px-4 lg:py-6">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-mid">
                  {featured.category}
                </p>
                <h2 className="font-display mt-3 text-[1.7rem] font-bold leading-[1.12] tracking-[-0.03em] text-brand sm:text-4xl">
                  <Link href={postHref(featured)} className="no-underline hover:underline">
                    {featured.title}
                  </Link>
                </h2>
                <p className="mt-4 max-w-xl text-base leading-7 text-ink-4">{featured.excerpt}</p>
                <Link
                  href={postHref(featured)}
                  className="mt-6 inline-flex h-11 items-center gap-2 rounded-[4px] bg-brand px-4 text-sm font-bold !text-white no-underline transition-colors hover:bg-brand-deep"
                >
                  Read article
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
              </div>
              <BlogCover
                post={featured}
                priority
                sizes="(min-width: 1024px) 560px, 100vw"
                className="order-1 aspect-[16/10] w-full rounded-2xl lg:order-2"
              />
            </article>
          ) : null}

          <div
            role="tablist"
            aria-label="Filter insights by category"
            className="mt-8 flex gap-2 overflow-x-auto pb-1"
          >
            {tabs.map(({ name: tab, count }) => {
              const selected = tab === active;
              const href = tab === "All" ? "/blogs/" : `/blogs/?category=${encodeURIComponent(tab)}`;
              return (
                <Link
                  key={tab}
                  href={href}
                  role="tab"
                  aria-selected={selected}
                  className={
                    selected
                      ? "shrink-0 rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white no-underline"
                      : "shrink-0 rounded-full border border-line-2 bg-white px-4 py-2 text-sm font-semibold text-brand no-underline transition-colors hover:border-brand"
                  }
                >
                  {tab}
                  <span className={selected ? "ml-2 text-white/60" : "ml-2 text-ink-5"}>{count}</span>
                </Link>
              );
            })}
          </div>

          {rest.length > 0 ? (
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((post) => (
                <BlogCard key={post.slug} post={post} />
              ))}
            </div>
          ) : (
            <p className="mt-8 text-sm text-ink-4">
              This is the only article in {active === "All" ? "insights" : active} right now.
            </p>
          )}
        </Container>
      </section>
    </main>
  );
}
