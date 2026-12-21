import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BlogCover } from "@/components/blog/BlogCover";
import { postHref, type BlogPost } from "@/lib/blog";

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="group relative flex h-full flex-col rounded-2xl border border-line bg-white p-3 shadow-[0_10px_30px_-24px_color-mix(in_srgb,var(--color-primary)_45%,transparent)] transition-shadow duration-300 hover:shadow-[0_18px_40px_-24px_color-mix(in_srgb,var(--color-primary)_55%,transparent)]">
      <BlogCover post={post} className="aspect-[16/10] w-full rounded-xl" />

      <div className="flex flex-1 flex-col px-2 pb-2 pt-4">
        {/* <span className="w-fit rounded-md bg-brand px-2 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-white">
          {post.category}
        </span> */}

        <h3 className="font-display mt-3 text-[1.05rem] font-bold leading-snug tracking-[-0.02em] text-brand">
          <Link
            href={postHref(post)}
            className="no-underline after:absolute after:inset-0 after:rounded-2xl after:content-[''] focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-brand focus-visible:after:ring-offset-2"
          >
            {post.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-6 text-ink-4">{post.excerpt}</p>

        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          {/* <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-5">Topic</p>
            <p className="mt-0.5 text-sm font-semibold text-brand">{post.category}</p>
          </div> */}
          <span className="inline-flex shrink-0 items-center gap-1.5 border-b border-brand pb-0.5 text-[13px] font-semibold text-brand">
            Read article
            <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
          </span>
        </div>
      </div>
    </article>
  );
}
