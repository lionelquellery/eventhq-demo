/**
 * RudderStack tracking wrapper
 *
 * En production, le SDK RudderStack doit être initialisé avec
 * un write key et un data plane URL (via un script dans layout.tsx).
 * Ce module fournit des fonctions de tracking typées.
 */

declare global {
  interface Window {
    rudderanalytics?: {
      track: (event: string, properties?: Record<string, unknown>) => void;
      page: (category?: string, name?: string, properties?: Record<string, unknown>) => void;
      identify: (userId: string, traits?: Record<string, unknown>) => void;
    };
  }
}

function getAnalytics() {
  if (typeof window !== "undefined" && window.rudderanalytics) {
    return window.rudderanalytics;
  }
  return null;
}

export interface TicketPurchasePayload {
  eventId: string;
  ticketId: string;
  revenue: number;
  eventName: string;
  category?: string;
  quantity?: number;
}

export function trackTicketPurchase(payload: TicketPurchasePayload) {
  const analytics = getAnalytics();
  if (analytics) {
    analytics.track("Ticket Purchased", payload as unknown as Record<string, unknown>);
  } else {
    console.log("[RudderStack] track:", "Ticket Purchased", payload);
  }
}

export function trackPageView(pageName: string, properties?: Record<string, unknown>) {
  const analytics = getAnalytics();
  if (analytics) {
    analytics.page("EventHQ", pageName, properties);
  }
}

export function trackEvent(eventName: string, properties?: Record<string, unknown>) {
  const analytics = getAnalytics();
  if (analytics) {
    analytics.track(eventName, properties);
  } else {
    console.log("[RudderStack] track:", eventName, properties);
  }
}
