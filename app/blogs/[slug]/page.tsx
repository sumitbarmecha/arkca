import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, BookOpen } from "lucide-react";
import { ArticleToc, type TocEntry } from "@/components/blog/ArticleToc";
import { BlogCard } from "@/components/blog/BlogCard";
import { BlogCover } from "@/components/blog/BlogCover";
import { FaqAccordion } from "@/components/home/FaqAccordion";
import { ArkSlider } from "@/components/ui/ArkSlider";
import { Container } from "@/components/ui/Container";
import {
  blogPosts,
  getPost,
  postHref,
  relatedPosts,
  type BlogBlock,
  type BlogPost,
} from "@/lib/blog";
import { consultationHref } from "@/lib/navigation";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return { title: `${post.title} | ARKCA Corporate`, description: post.excerpt };
}

/** Slug an h2 heading for anchor links */
function toId(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Unique anchor ids for every h2/h3 block, plus the entries for the table of contents. */
function buildHeadings(post: BlogPost) {
  const used = new Set<string>(["article-title"]);
  const ids: (string | undefined)[] = [];
  const entries: TocEntry[] = [{ id: "article-title", text: post.title, level: 1 }];
  for (const block of post.blocks) {
    if (block.type !== "h2" && block.type !== "h3") {
      ids.push(undefined);
      continue;
    }
    const base = toId(block.text) || block.type;
    let id = base;
    let n = 2;
    while (used.has(id)) id = `${base}-${n++}`;
    used.add(id);
    ids.push(id);
    entries.push({ id, text: block.text, level: block.type === "h2" ? 2 : 3 });
  }
  return { ids, entries };
}

/** Approximate reading time */
function readingTime(blocks: BlogBlock[]) {
  const words = blocks.reduce((acc, b) => {
    if (b.type === "ul") return acc + b.items.join(" ").split(/\s+/).length;
    if ("text" in b) return acc + b.text.split(/\s+/).length;
    return acc;
  }, 0);
  return Math.max(1, Math.round(words / 200));
}

/* ─── Block renderers ─────────────────────────────────────────────────────── */

function Block({ block, id }: { block: BlogBlock; id?: string }) {
  switch (block.type) {
    case "h2": {
      return (
        <h2
          id={id}
          className="font-display group relative mt-14 scroll-mt-28 text-[1.5rem] font-bold leading-snug tracking-[-0.02em] text-brand md:text-[1.75rem]"
        >
          {/* accent bar */}
          <span className="absolute -left-5 top-1 h-6 w-[3px] rounded-full bg-accent opacity-0 transition-opacity group-[.in-view]:opacity-100 md:-left-7" />
          {block.text}
        </h2>
      );
    }
    case "h3":
      return (
        <h3 id={id} className="font-display mt-9 scroll-mt-28 text-lg font-bold tracking-[-0.01em] text-brand md:text-xl">
          {block.text}
        </h3>
      );
    case "ul":
      return (
        <ul className="mt-5 space-y-3">
          {block.items.map((item) => (
            <li key={item} className="flex gap-3 text-[0.9375rem] leading-7 text-ink-2">
              <span className="mt-[0.6rem] size-[5px] shrink-0 rounded-full bg-accent" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    case "callout":
      return (
        <div className="relative mt-10 overflow-hidden rounded-2xl bg-brand px-6 py-6 md:px-8">
          {/* subtle pattern */}
          <span className="pointer-events-none absolute -right-10 -top-10 size-48 rounded-full bg-white/[0.04]" />
          <span className="pointer-events-none absolute -bottom-6 right-16 size-28 rounded-full bg-white/[0.04]" />
          <p className="relative text-[0.9375rem] font-medium leading-7 text-white/90">
            <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.12em] text-accent">
              ARKCA Note
            </span>
            {block.text}
          </p>
        </div>
      );
    default:
      return (
        <p className="mt-5 text-[0.9375rem] leading-[1.8] text-ink-2">{block.text}</p>
      );
  }
}

/* ─── Sidebar: related articles ──────────────────────────────────────────── */

function RelatedArticles({ posts }: { posts: BlogPost[] }) {
  if (posts.length === 0) return null;
  return (
    <div className="rounded-2xl border border-line bg-white p-5">
      <p className="px-1 text-[10px] font-bold uppercase tracking-[0.16em] text-ink-5">
        Related articles
      </p>
      <ul className="mt-3 divide-y divide-line">
        {posts.map((p) => (
          <li key={p.slug}>
            <Link
              href={postHref(p)}
              className="group flex items-center gap-3.5 py-3 no-underline first:pt-1 last:pb-1"
            >
              <span className="relative block size-16 shrink-0 overflow-hidden rounded-xl bg-soft-2 ring-1 ring-black/5">
                <BlogCover
                  post={p}
                  sizes="64px"
                  className="size-full transition-transform duration-500 group-hover:scale-110"
                />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[10px] font-bold uppercase tracking-[0.12em] text-ink-5">
                  {p.category}
                </span>
                <span className="font-display mt-1 line-clamp-3 block text-[0.8125rem] font-bold leading-[1.35] tracking-[-0.01em] text-brand transition-colors group-hover:underline">
                  {p.title}
                </span>
              </span>
              <ArrowRight
                className="size-4 shrink-0 -translate-x-1 text-ink-5 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:text-brand group-hover:opacity-100"
                aria-hidden
              />
            </Link>
          </li>
        ))}
      </ul>
      <Link
        href="/blogs/"
        className="mt-3 inline-flex items-center gap-1.5 px-1 text-[0.8125rem] font-semibold text-brand no-underline hover:underline"
      >
        View all insights
        <ArrowRight className="size-3.5" aria-hidden />
      </Link>
    </div>
  );
}

/* ─── Page ───────────────────────────────────────────────────────────────── */

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const related = blogPosts.filter((p) => p.slug !== post.slug);
  const { ids, entries: tocEntries } = buildHeadings(post);
  const sidebarRelated = relatedPosts(post, 3);
  const mins = readingTime(post.blocks);
  const faqJsonLd =
    post.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: post.faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        }
      : null;

  return (
    <main id="content" className="bg-canvas">

      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <div className="bg-brand pb-0 pt-10 md:pt-14">
        <Container>
          {/* Back link */}
          <Link
            href="/blogs/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-white/70 no-underline transition-colors hover:text-white"
          >
            <ArrowLeft className="size-4" aria-hidden />
            All insights
          </Link>

          {/* Two-column hero: text left, image right */}
          <div className="mt-8 grid items-end gap-8 lg:grid-cols-[1fr_480px] xl:grid-cols-[1fr_540px] lg:gap-12">
            {/* Text */}
            <header className="pb-10 md:pb-14">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-accent">
                  {post.category}
                </span>
                <span className="flex items-center gap-1.5 text-[11px] text-white/50">
                  <BookOpen className="size-3.5" aria-hidden />
                  {mins} min read
                </span>
              </div>
              <h1 id="article-title" className="font-display mt-5 scroll-mt-28 text-[2rem] font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-[2.4rem] lg:text-[2.6rem] xl:text-[2.8rem]">
                {post.title}
              </h1>
              <p className="mt-4 max-w-xl text-base leading-7 text-white/65 md:text-[1.0625rem]">
                {post.excerpt}
              </p>
            </header>

            {/* Featured image — flush to bottom of hero */}
            <div className="relative overflow-hidden rounded-t-[1.5rem] shadow-[0_-8px_40px_-10px_rgba(0,0,0,0.5)]">
              <BlogCover
                post={post}
                priority
                sizes="(min-width: 1280px) 540px, (min-width: 1024px) 480px, 100vw"
                className="aspect-[16/10] w-full"
              />
            </div>
          </div>
        </Container>
      </div>

      {/* ── Article + Sidebar ─────────────────────────────────────────────── */}
      <Container>
        <div className="relative gap-10 py-12 md:py-16 lg:grid lg:grid-cols-[1fr_288px] xl:grid-cols-[1fr_312px] lg:gap-14 xl:gap-16">

          {/* Article body */}
          <article className="min-w-0">
            {post.blocks.map((block, i) => (
              <Block key={i} block={block} id={ids[i]} />
            ))}

            {/* FAQ */}
            {post.faqs.length > 0 && (
              <section aria-labelledby="faq-title" className="mt-16">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-mid">
                  Quick answers
                </p>
                <h2
                  id="faq-title"
                  className="font-display mt-2 text-[1.5rem] font-bold leading-snug tracking-[-0.02em] text-brand md:text-[1.75rem]"
                >
                  Frequently asked questions
                </h2>
                <div className="mt-6">
                  <FaqAccordion items={post.faqs} />
                </div>
                {faqJsonLd && (
                  <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
                  />
                )}
              </section>
            )}

            {/* Divider */}
            <div className="mt-14 border-t border-line" />

            {/* Bottom CTA */}
            <div className="mt-10 overflow-hidden rounded-[1.5rem] bg-brand">
              <div className="relative flex flex-col gap-5 p-7 sm:flex-row sm:items-center sm:justify-between md:p-8">
                {/* pattern */}
                <span className="pointer-events-none absolute right-0 top-0 h-full w-56 bg-gradient-to-l from-white/[0.06] to-transparent" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
                    Need guidance?
                  </p>
                  <p className="font-display mt-2 text-xl font-bold tracking-[-0.02em] text-white">
                    Not sure what applies to your business?
                  </p>
                  <p className="mt-1.5 text-sm leading-6 text-white/60">
                    Tell us what you make, import or sell. We will map the registrations you need.
                  </p>
                </div>
                <a
                  href={consultationHref}
                  className="relative inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold !text-brand no-underline transition-colors hover:bg-accent-soft"
                >
                  Book a consultation
                  <ArrowRight className="size-4" aria-hidden />
                </a>
              </div>
            </div>
          </article>

          {/* Sticky sidebar */}
          <aside className="hidden lg:block">
              <div className="sticky top-[calc(var(--header-height)+1.5rem)] max-h-[calc(100vh-var(--header-height)-3rem)] no-scrollbar space-y-5 overflow-y-auto overscroll-contain pb-1">

                {/* Table of contents */}
                {tocEntries.length > 1 && (
                  <div className="rounded-2xl border border-line bg-white p-5">
                    <p className="px-1 text-[10px] font-bold uppercase tracking-[0.16em] text-ink-5">
                      On this page
                    </p>
                    <ArticleToc entries={tocEntries} />
                  </div>
                )}

                {/* Related articles */}
                <RelatedArticles posts={sidebarRelated} />

                {/* Consultation card */}
                <div className="rounded-2xl bg-soft p-5">
                  <p className="font-display text-[0.9375rem] font-bold leading-snug text-brand">
                    Not sure which registrations apply?
                  </p>
                  <p className="mt-2 text-[0.8125rem] leading-5 text-ink-4">
                    Speak with ARKCA to understand your compliance requirements before your next deadline.
                  </p>
                  <a
                    href={consultationHref}
                    className="mt-4 inline-flex h-10 w-full items-center justify-center rounded-full bg-brand px-5 text-[0.8125rem] font-semibold text-white no-underline transition-colors hover:bg-brand-deep"
                  >
                    Book a consultation
                  </a>
                </div>

              </div>
            </aside>
        </div>
      </Container>

      {/* ── Related articles ──────────────────────────────────────────────── */}
      {related.length > 0 && (
        <section
          aria-labelledby="related-title"
          className="overflow-x-clip border-t border-line bg-white py-14 md:py-20"
        >
          <Container>
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-mid">
                  Keep reading
                </p>
                <h2
                  id="related-title"
                  className="font-display mt-2 text-2xl font-bold tracking-[-0.02em] text-brand md:text-3xl"
                >
                  More insights
                </h2>
              </div>
              <Link
                href="/blogs/"
                className="hidden shrink-0 items-center gap-1.5 text-sm font-semibold text-brand no-underline hover:underline sm:inline-flex"
              >
                All insights
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>

            <div className="mt-8">
              <ArkSlider label="More insights" tone="light" alwaysSlide desktopColumns={3}>
                {related.map((p) => (
                  <BlogCard key={p.slug} post={p} />
                ))}
              </ArkSlider>
            </div>
          </Container>
        </section>
      )}
    </main>
  );
}
