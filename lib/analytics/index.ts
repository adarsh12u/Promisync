type AnalyticsEvent = {
  action: string;
  category: string;
  label?: string;
  value?: number;
};

export function trackEvent({ action, category, label, value }: AnalyticsEvent) {
  if (typeof window === "undefined") return;

  const analyticsId = process.env.NEXT_PUBLIC_ANALYTICS_ID;
  if (!analyticsId) return;

  // Placeholder for analytics integration — configure via NEXT_PUBLIC_ANALYTICS_ID
  if (process.env.NODE_ENV === "development") {
    console.debug("[Analytics]", { action, category, label, value });
  }
}

export function trackPageView(path: string) {
  trackEvent({ action: "page_view", category: "navigation", label: path });
}

export function trackCTAClick(label: string) {
  trackEvent({ action: "cta_click", category: "engagement", label });
}

export function trackFormSubmission(formName: string) {
  trackEvent({ action: "form_submit", category: "conversion", label: formName });
}
