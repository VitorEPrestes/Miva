// Simple analytics utility
// Can be integrated with Google Analytics, Plausible, or other services

export function trackEvent(name: string, properties?: Record<string, unknown>) {
  // Google Analytics
  if (typeof window !== "undefined" && (window as any).gtag) {
    (window as any).gtag("event", name, properties);
  }

  // Plausible
  if (typeof window !== "undefined" && (window as any).plausible) {
    (window as any).plausible(name, { props: properties });
  }

  // Console log in development
  if (process.env.NODE_ENV === "development") {
    console.log(`[Analytics] ${name}`, properties);
  }
}

export function trackPageView(url: string) {
  trackEvent("page_view", { page_path: url });
}

export function trackFormSubmission(formName: string, success: boolean) {
  trackEvent("form_submission", {
    form_name: formName,
    success,
  });
}

export function trackButtonClick(buttonName: string, location: string) {
  trackEvent("button_click", {
    button_name: buttonName,
    location,
  });
}
