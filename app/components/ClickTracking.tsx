"use client";

import { useEffect } from "react";
import { siteData } from "../data/siteData";
import { getClickEvent, trackEvent } from "../lib/analytics";

/** One listener for the whole site: demo, phone, WhatsApp, email and `data-cta` clicks. */
export default function ClickTracking() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = (event.target as Element | null)?.closest("a, [data-cta]");
      if (!target) return;
      const click = getClickEvent(
        target.getAttribute("href"),
        target.getAttribute("data-cta"),
        siteData.navigation.demoUrl
      );
      if (click) trackEvent(click.name, { ...click.params, page_path: window.location.pathname });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
