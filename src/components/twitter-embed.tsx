"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    twttr?: { widgets?: { load: (el?: HTMLElement) => void } };
  }
}

export default function TwitterEmbed() {
  useEffect(() => {
    const getTheme = () =>
      document.documentElement.classList.contains("dark") ? "dark" : "light";

    const slots = Array.from(
      document.querySelectorAll<HTMLQuoteElement>("blockquote.twitter-tweet")
    ).map((el) => {
      const href = el.querySelector("a")?.href;
      const slot = document.createElement("div");
      slot.className = "my-6";
      el.replaceWith(slot);
      return { slot, href };
    });

    if (slots.length === 0) return;

    const loadScript = (onReady: () => void) => {
      if (document.getElementById("twitter-widgets-js")) {
        onReady();
        return;
      }
      const script = document.createElement("script");
      script.id = "twitter-widgets-js";
      script.src = "https://platform.x.com/widgets.js";
      script.async = true;
      script.onload = onReady;
      document.body.appendChild(script);
    };

    const renderTweets = () => {
      const theme = getTheme();

      slots.forEach(({ slot, href }) => {
        if (!href) return;
        slot.innerHTML = "";
        const bq = document.createElement("blockquote");
        bq.className = "twitter-tweet";
        bq.dataset.theme = theme;
        const a = document.createElement("a");
        a.href = href;
        bq.appendChild(a);
        slot.appendChild(bq);
      });

      window.twttr?.widgets?.load();
    };

    loadScript(renderTweets);

    let lastTheme = getTheme();
    const observer = new MutationObserver(() => {
      const nextTheme = getTheme();
      if (nextTheme === lastTheme) return;
      lastTheme = nextTheme;
      renderTweets();
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  return null;
}