import { SITE } from "../data";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/** GA4 Measurement ID (kept in one place — mirrored in index.html gtag snippet). */
export const GA4_ID = SITE.ga4Id;

/** True when the gtag.js library has been loaded (index.html snippet). */
const ready = () => typeof window !== "undefined" && typeof window.gtag === "function";

/** Send a virtual page view — used for every SPA route change. */
export function pageview(path: string, title: string = document.title) {
  if (!ready()) return;
  window.gtag!("event", "page_view", {
    send_to: GA4_ID,
    page_title: title,
    page_location: window.location.href,
    page_path: path,
  });
}

/** Send a custom event, e.g. trackEvent("generate_lead", { event_label: "Veena" }). */
export function trackEvent(name: string, params?: Record<string, unknown>) {
  if (!ready()) return;
  window.gtag!("event", name, {
    send_to: GA4_ID,
    ...params,
  });
}
