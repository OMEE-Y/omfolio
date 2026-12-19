"use client";

import {
  GithubLogo,
  LinkedinLogo,
  EnvelopeSimple,
  House,
} from "@phosphor-icons/react";

import { NavItem } from "@/components/nav-item";
import { ProjectCard } from "@/components/project-card";
import { TechIcon } from "@/components/tech";
import EducationPage from "@/components/education";
import Header from "@/components/header";
import AboutSection from "@/components/about";
import OSSSection from "@/components/oss";
import BlogsSection from "@/components/blogs";
import ThemeToggle from "@/components/toggle";
import type { BlogMeta } from "@/lib/blogs";

import PROJECT_DATA from "@/data/projects.json";

const STRIPE_STYLE = {
  backgroundImage:
    "repeating-linear-gradient(-45deg, transparent, transparent 2px, currentColor 2px, currentColor 3px, transparent 3px, transparent 6px)",
};

const SOCIAL_LINKS = [
  { icon: GithubLogo, href: "https://github.com/OMEE-Y" },
  { icon: LinkedinLogo, href: "https://www.linkedin.com/in/omyewalelinks" },
  { icon: EnvelopeSimple, href: "mailto:yewaleom394@gmail.com" },
];

export default function PortfolioClient({ blogs }: { blogs: BlogMeta[] }) {
  return (
    <div
      className="flex min-h-screen flex-col bg-white font-sans text-zinc-700 antialiased transition-colors duration-500 selection:bg-black selection:text-white dark:bg-[#050505] dark:text-zinc-400 dark:selection:bg-white dark:selection:text-black"
      style={{ scrollbarGutter: "stable" }}
    >
      {/* Decorative rails */}
      <div className="pointer-events-none fixed inset-0 z-0 hidden overflow-hidden md:block">
        <div
          className="absolute inset-y-0 left-0 w-[60px] border-r border-dashed border-black/70 opacity-20 dark:border-white dark:opacity-15"
          style={STRIPE_STYLE}
        />
        <div
          className="absolute inset-y-0 right-0 w-[60px] border-l border-dashed border-black/70 opacity-20 dark:border-white dark:opacity-15"
          style={STRIPE_STYLE}
        />
      </div>

      <main className="relative z-10 mx-auto w-full max-w-2xl flex-1 space-y-16 px-6 pt-24 pb-32">
        <Header />
        <AboutSection />

        <section>
          <div className="flex items-baseline justify-between border-b border-zinc-200/80 pb-4 dark:border-zinc-800/80">
            <h2 className="font-instrument text-3xl tracking-tight text-zinc-900 dark:text-zinc-100">
              projects
            </h2>
            <span className="font-mono text-[11px] uppercase tracking-widest text-zinc-400">
              {String(PROJECT_DATA.length).padStart(2, "0")} shipped
            </span>
          </div>

          <div className="divide-y divide-zinc-200/70 dark:divide-zinc-800/70">
            {PROJECT_DATA.map((project, index) => (
              <ProjectCard
                key={project.title}
                index={index}
                {...project}
              />
            ))}
          </div>
        </section>

      
        <OSSSection />
          <BlogsSection blogs={blogs} />
        <TechIcon />
        <EducationPage />
      </main>

      <nav className="fixed bottom-8 left-1/2 z-50 flex -translate-x-1/2 items-center gap-1 rounded-xl border border-zinc-200/80 bg-white/70 px-2 py-1.5 shadow-lg backdrop-blur-md dark:border-white/10 dark:bg-[#0a0a0a]/70">
        <NavItem icon={House} href="/" external={false} />

        <div className="mx-1 h-4 w-px bg-zinc-200/80 dark:bg-white/10" />

        {SOCIAL_LINKS.map(({ icon, href }) => (
          <NavItem key={href} icon={icon} href={href} />
        ))}

        <div className="mx-1 h-4 w-px bg-zinc-200/80 dark:bg-white/10" />

        <ThemeToggle />
      </nav>
    </div>
  );
}