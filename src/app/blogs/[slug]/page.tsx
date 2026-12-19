import Link from "next/link";
import { notFound } from "next/navigation";
import { getBlogBySlug } from "@/lib/blogs";
import ThemeToggle from "@/components/toggle";
import ScrollToTop from "@/components/scroll-to-top";
import TwitterEmbed from "@/components/twitter-embed";

export const dynamic = "force-dynamic";

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogBySlug(decodeURIComponent(slug));
  if (!post) notFound();

  return (
    <div className="min-h-screen bg-white text-black transition-colors selection:bg-[#1a8917] selection:text-white dark:bg-black dark:text-white dark:selection:bg-emerald-500 dark:selection:text-black">
      <div className="h-1 bg-[#1a8917] dark:bg-emerald-500" />

      <article className="mx-auto max-w-[680px] px-6 pt-10 pb-28">
        <nav className="mb-12 flex items-center justify-between border-b border-black/10 pb-5 dark:border-white/15">
          <Link
            href="/"
            className="font-mono text-xs font-medium text-black/70 hover:text-[#1a8917] dark:text-white/70 dark:hover:text-emerald-400"
          >
            ← all posts
          </Link>
          <ThemeToggle />
        </nav>

        <header className="space-y-4 border-b border-black/10 pb-8 dark:border-white/15">
          {post.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#1a8917]/30 bg-[#1a8917]/10 px-3 py-0.5 font-mono text-[11px] font-medium text-[#1a8917] dark:border-emerald-400/30 dark:bg-emerald-500/15 dark:text-emerald-400"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          <h1 className="font-instrument text-4xl leading-[1.15] tracking-tight sm:text-5xl">
            {post.title}
          </h1>

          {post.summary && (
            <p className="text-lg leading-relaxed text-black/65 dark:text-white/65">
              {post.summary}
            </p>
          )}

          <div className="flex items-center gap-3 pt-2 font-mono text-xs text-black/55 dark:text-white/55">
            <span>{post.date}</span>
            <span className="text-[#1a8917] dark:text-emerald-400">•</span>
            <span>{post.readingTime}</span>
          </div>
        </header>

        <div
          className="mt-8 space-y-6 text-[18px] leading-[1.8] text-black/90 dark:text-white/90 [&_a]:font-medium [&_a]:text-[#1a8917] [&_a]:underline [&_a]:decoration-[#1a8917]/50 [&_a]:underline-offset-4 hover:[&_a]:decoration-[#1a8917] dark:[&_a]:text-emerald-400 dark:[&_a]:decoration-emerald-400/50 dark:hover:[&_a]:decoration-emerald-400 [&_blockquote]:border-l-[3px] [&_blockquote]:border-[#1a8917] [&_blockquote]:pl-5 [&_blockquote]:italic [&_blockquote]:text-black/75 dark:[&_blockquote]:border-emerald-400 dark:[&_blockquote]:text-white/75 [&_code]:rounded [&_code]:bg-[#1a8917]/10 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[0.85em] [&_code]:text-[#1a8917] dark:[&_code]:bg-emerald-500/15 dark:[&_code]:text-emerald-300 [&_h2]:mt-12 [&_h2]:mb-3 [&_h2]:font-instrument [&_h2]:text-3xl [&_h2]:tracking-tight dark:[&_h2]:text-white [&_h3]:mt-9 [&_h3]:mb-2 [&_h3]:text-xl [&_h3]:font-semibold [&_li]:my-1.5 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-6 [&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:border [&_pre]:border-black/15 [&_pre]:bg-black/[0.03] [&_pre]:p-4 dark:[&_pre]:border-white/15 dark:[&_pre]:bg-white/[0.04] [&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_pre_code]:text-inherit [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6"
          dangerouslySetInnerHTML={{ __html: post.contentHtml }}
        />
      </article>

      <ScrollToTop />
      <TwitterEmbed />
    </div>
  );
}