import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { remark } from "remark";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeStringify from "rehype-stringify";

const BLOGS_DIR = path.join(process.cwd(), "content/blogs");

export interface BlogMeta {
  slug: string;
  title: string;
  summary: string;
  date: string;
  tags: string[];
  readingTime: string;
}

export interface BlogPost extends BlogMeta {
  contentHtml: string;
}

function calcReadingTime(content: string): string {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.ceil(words / 200))} min read`;
}

function formatDate(dateStr: string): string {
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function parseBlogFile(slug: string, raw: string) {
  const normalized = raw.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n").trimStart();
  const { data, content } = matter(normalized);

  return {
    meta: {
      slug,
      title: String(data.title ?? slug),
      summary: String(data.summary ?? ""),
      date: formatDate(String(data.date ?? "")),
      tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
      readingTime: calcReadingTime(content),
    } satisfies BlogMeta,
    content,
  };
}

export function getAllBlogs(): BlogMeta[] {
  if (!fs.existsSync(BLOGS_DIR)) return [];

  return fs
    .readdirSync(BLOGS_DIR)
    .filter((f) => f.endsWith(".md"))
    .map((file) => {
      const slug = file.replace(/\.md$/, "");
      const raw = fs.readFileSync(path.join(BLOGS_DIR, file), "utf8");
      return parseBlogFile(slug, raw).meta;
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export async function getBlogBySlug(slug: string): Promise<BlogPost | null> {
  const safeSlug = path.basename(decodeURIComponent(slug)).replace(/\.md$/, "");
  const fullPath = path.join(BLOGS_DIR, `${safeSlug}.md`);

  if (!fs.existsSync(fullPath)) return null;

  const raw = fs.readFileSync(fullPath, "utf8");
  const { meta, content } = parseBlogFile(safeSlug, raw);

  const processed = await remark()
    .use(remarkGfm)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeStringify, { allowDangerousHtml: true })
    .process(content);

  return {
    ...meta,
    contentHtml: String(processed),
  };
}