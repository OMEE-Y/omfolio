"use client";

import { useEffect, useState } from "react";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Scroll to top"
      className="fixed right-6 bottom-6 rounded-full border border-black/15 bg-white/90 px-3.5 py-2 font-mono text-xs text-black/75 backdrop-blur transition-colors hover:border-[#1a8917] hover:text-[#1a8917] dark:border-white/15 dark:bg-black/90 dark:text-white/75 dark:hover:border-emerald-400 dark:hover:text-emerald-400"
    >
      ↑ top
    </button>
  );
}