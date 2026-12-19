import Link from "next/link";
import type { BlogMeta } from "@/lib/blogs";

const pad = (n: number) => String(n).padStart(2, "0");

export default function BlogsSection({ blogs }: { blogs: BlogMeta[] }) {
  return (
    <section className="w-full">
      <div className="flex items-baseline justify-between border-b border-zinc-200 pb-4 dark:border-zinc-800">
        <h2 className="font-instrument text-3xl tracking-tight text-zinc-900 dark:text-zinc-100">blogs</h2>
        <span className="font-mono text-[11px] uppercase tracking-widest text-zinc-400">
          {pad(blogs.length)} posts
        </span>
      </div>

      {!blogs.length ? (
        <p className="py-6 font-mono text-xs text-zinc-400 dark:text-zinc-500">
          Add .md files to content/blogs to publish posts.
        </p>
      ) : (
        <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
          {blogs.map((post, i) => (
            <Link
              key={post.slug}
              href={`/blogs/${post.slug}`}
              className="group flex items-start justify-between gap-4 py-6"
            >
              <div className="flex min-w-0 items-baseline gap-5 sm:gap-10">
                <span className="shrink-0 select-none font-mono text-xs text-zinc-400 dark:text-zinc-600">
                  {pad(i + 1)}
                </span>

                <div className="min-w-0 space-y-1.5">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="text-base tracking-tight text-zinc-900 group-hover:underline dark:text-zinc-100 sm:text-lg">
                      {post.title}
                    </h3>
                    <span className="font-mono text-[11px] text-zinc-400 dark:text-zinc-500">
                      {post.date} · {post.readingTime}
                    </span>
                  </div>

                  {post.summary && (
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">{post.summary}</p>
                  )}

                  {post.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1.5">
                      {post.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded border border-zinc-200 bg-zinc-50 px-1.5 py-0.5 font-mono text-[11px] text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900/40 dark:text-zinc-400"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <span className="mt-1 shrink-0 font-mono text-xs text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:text-zinc-950 dark:group-hover:text-white">
                →
              </span>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}