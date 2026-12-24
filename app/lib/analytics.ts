export type ClickEvent = { name: string; params: Record<string, string> };

declare global {
  interface Window {
    gtag?: (command: "event", name: string, params?: Record<string, string>) => void;
  }
}

/** Decides which Google Analytics event a click should send, if any. */
export function getClickEvent(
  href: string | null,
  cta: string | null,
  demoUrl: string
): ClickEvent | null {
  if (href?.startsWith("tel:")) return { name: "phone_click", params: {} };
  if (href?.startsWith("mailto:")) return { name: "email_click", params: {} };
  if (href?.startsWith("https://wa.me/")) return { name: "whatsapp_click", params: {} };
  if (href && new URL(href, demoUrl).origin === new URL(demoUrl).origin && /^https?:/.test(href)) {
    return { name: "demo_click", params: {} };
  }
  return cta ? { name: "cta_click", params: { cta_id: cta } } : null;
}

/** Sends an event. Never pass names, emails, phone numbers or messages here. */
export function trackEvent(name: string, params: Record<string, string> = {}) {
  window.gtag?.("event", name, params);
}
