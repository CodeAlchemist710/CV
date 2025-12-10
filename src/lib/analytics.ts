"use client";

type EventName = "page_view" | "click" | "scroll" | "download" | "contact_submit";

interface AnalyticsEvent {
  name: EventName;
  properties?: Record<string, string | number | boolean>;
}

export function trackEvent({ name, properties }: AnalyticsEvent) {
  if (typeof window === "undefined") return;
  
  // Google Analytics 4
  if (typeof window.gtag === "function") {
    window.gtag("event", name, properties);
  }

  // Console in development
  if (process.env.NODE_ENV === "development") {
    console.log("[Analytics]", name, properties);
  }
}

export function trackPageView(url: string) {
  trackEvent({ name: "page_view", properties: { page_path: url } });
}

export function trackClick(element: string, section?: string) {
  trackEvent({ name: "click", properties: { element, section: section ?? "unknown" } });
}

export function trackDownload(file: string) {
  trackEvent({ name: "download", properties: { file } });
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}
