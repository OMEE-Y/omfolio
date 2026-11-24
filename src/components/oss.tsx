"use client";

import { useState, useEffect, useMemo } from "react";

interface PRItem {
  id: number;
  title: string;
  html_url: string;
  repo: string;
  org: string;
  dateStr: string;
}

const USERNAME = "OMEE-Y";
const BLOCKED_ORGS = new Set(["zero-to-mastery", "voss-labs"]);
const API_URL = `https://api.github.com/search/issues?q=${encodeURIComponent(
  `type:pr is:merged author:${USERNAME}`
)}&sort=updated&per_page=100`;

const OrgAvatar = ({ org, className }: { org: string; className: string }) => (
  <img
    src={`https://github.com/${org}.png?size=96`}
    alt={org}
    className={className}
    loading="lazy"
    onError={(e) => {
      e.currentTarget.src = `https://github.com/identicons/${org}.png`;
    }}
  />
);

export default function OSSSection() {
  const [prs, setPrs] = useState<PRItem[] | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const ac = new AbortController();
    fetch(API_URL, { cache: "force-cache", signal: ac.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then(({ items = [] }) => {
        setPrs(
          items
            .map((item: any) => {
              const repo = item.repository_url.replace("https://api.github.com/repos/", "");
              return {
                id: item.id,
                title: item.title,
                html_url: item.html_url,
                repo,
                org: repo.split("/")[0],
                dateStr: item.closed_at
                  ? new Date(item.closed_at).toLocaleDateString("en-US", { month: "short", day: "numeric" })
                  : "",
              };
            })
            .filter((pr: PRItem) => !BLOCKED_ORGS.has(pr.org.toLowerCase()))
        );
      })
      .catch((err) => err?.name !== "AbortError" && setError(true));

    return () => ac.abort();
  }, []);

  const orgGroups = useMemo(() => {
    if (!prs) return [];
    const map = new Map<string, PRItem[]>();
    prs.forEach((pr) => map.set(pr.org, [...(map.get(pr.org) ?? []), pr]));
    return Array.from(map.entries());
  }, [prs]);

  return (
    <section className="w-full">
      <div className="mb-6">
        <h2 className="font-instrument text-3xl font-normal tracking-tight text-zinc-900 dark:text-zinc-100">
          open source
        </h2>
        <p className="mt-0.5 text-xs text-zinc-500">
          Organizations and repositories with merged contributions
        </p>
      </div>

      {error ? (
        <p className="font-mono text-xs text-zinc-400">
          Unable to fetch contributions. View on{" "}
          <a href={`https://github.com/${USERNAME}`} className="underline hover:text-zinc-600 dark:hover:text-zinc-300" target="_blank" rel="noreferrer">
            GitHub
          </a>.
        </p>
      ) : !prs ? (
        <div className="space-y-3">
          <div className="h-10 w-full animate-pulse rounded bg-zinc-100 dark:bg-zinc-900" />
          <div className="h-10 w-full animate-pulse rounded bg-zinc-100 dark:bg-zinc-900" />
        </div>
      ) : (
        <div className="space-y-6">
          {orgGroups.map(([org, items]) => (
            <div key={org} className="space-y-2.5">
              <a
                href={`https://github.com/${org}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-xs font-medium text-zinc-900 hover:underline dark:text-zinc-100"
              >
                <OrgAvatar org={org} className="h-5 w-5 rounded bg-zinc-100 object-cover dark:bg-zinc-800" />
                <span>{org}</span>
              </a>

              <div className="ml-2.5 space-y-2 border-l border-zinc-200 pl-4 dark:border-zinc-800">
                {items.map((pr) => (
                  <a
                    key={pr.id}
                    href={pr.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between gap-4 text-xs text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                  >
                    <div className="min-w-0 truncate">
                      <span className="group-hover:underline">{pr.title}</span>
                      <span className="ml-2 font-mono text-[11px] text-zinc-400 dark:text-zinc-500">
                        {pr.repo.split("/")[1]}
                      </span>
                    </div>
                    <span className="shrink-0 font-mono text-[11px] text-zinc-400 dark:text-zinc-500">{pr.dateStr}</span>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}