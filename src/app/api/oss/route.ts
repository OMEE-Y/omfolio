import { NextResponse } from "next/server";

const USERNAME = "OMEE-Y";
const BLOCKED_ORGS = new Set(["zero-to-mastery", "voss-labs"]);
const API_URL = `https://api.github.com/search/issues?q=${encodeURIComponent(
  `type:pr is:merged author:${USERNAME}`
)}&sort=updated&per_page=100`;

interface PRItem {
  id: number;
  title: string;
  html_url: string;
  repo: string;
  org: string;
  dateStr: string;
}

let memoryCache: { prs: PRItem[]; expiresAt: number } | null = null;
const CACHE_TTL_MS = 60 * 60 * 1000;

export const revalidate = 3600;

function parsePRs(items: unknown[]): PRItem[] {
  return items
    .map((raw: any) => {
      const repo = String(raw?.repository_url ?? "").replace(
        "https://api.github.com/repos/",
        ""
      );
      const org = repo.split("/")[0] ?? "";
      return {
        id: Number(raw?.id),
        title: String(raw?.title ?? ""),
        html_url: String(raw?.html_url ?? ""),
        repo,
        org,
        dateStr: raw?.closed_at
          ? new Date(raw.closed_at).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
            })
          : "",
      };
    })
    .filter(
      (pr: PRItem) =>
        Boolean(pr.id) &&
        Boolean(pr.org) &&
        !BLOCKED_ORGS.has(pr.org.toLowerCase())
    );
}

export async function GET() {
  const now = Date.now();
  if (memoryCache && memoryCache.expiresAt > now) {
    return NextResponse.json(
      { prs: memoryCache.prs, cached: true },
      { headers: { "Cache-Control": "no-store" } }
    );
  }

  try {
    const res = await fetch(API_URL, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": `${USERNAME}-oss-section`,
      },
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      if (memoryCache) {
        return NextResponse.json(
          { prs: memoryCache.prs, stale: true },
          { headers: { "Cache-Control": "no-store" } }
        );
      }
      return NextResponse.json(
        { error: `GitHub API returned ${res.status}` },
        { status: res.status, headers: { "Cache-Control": "no-store" } }
      );
    }

    const data = await res.json();
    const prs = parsePRs(Array.isArray(data?.items) ? data.items : []);

    if (prs.length > 0) {
      memoryCache = { prs, expiresAt: now + CACHE_TTL_MS };
    }

    return NextResponse.json(
      { prs },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch {
    if (memoryCache) {
      return NextResponse.json(
        { prs: memoryCache.prs, stale: true },
        { headers: { "Cache-Control": "no-store" } }
      );
    }
    return NextResponse.json(
      { error: "Failed to fetch open source contributions" },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  }
}