/**
 * Google Ads conversion tracking helpers.
 * Tag ID: AW-804627233
 *
 * Each function fires a gtag conversion event and fails silently
 * if window.gtag is not yet available (e.g. ad-blockers, SSR).
 */

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

const ADS_ID = "AW-804627233";

// Google Ads conversion labels
const WHATSAPP_LABEL = "_lONCI2b3JUdEKHG1v8C";
const BOOKING_FORM_LABEL = "bbZkCPKY5ZUdEKHG1v8C";

// Website phone-number clicks "Click to call" conversion label:
// Set to null until provided. Do NOT use "Calls from ads" for website links.
const CALL_CONVERSION_LABEL: string | null = null;

interface ConversionParams {
  send_to: string;
  value?: number;
  currency?: string;
  [key: string]: unknown;
}

function fire(label: string, extraParams?: Record<string, unknown>): void {
  try {
    if (typeof window !== "undefined" && typeof window.gtag === "function") {
      const payload: ConversionParams = {
        send_to: `${ADS_ID}/${label}`,
        ...extraParams,
      };
      window.gtag("event", "conversion", payload);
    }
  } catch {
    // Fail silently — never break UX due to analytics.
  }
}

/**
 * Fire when the user clicks any website phone link (e.g. tel:8108107271).
 * Only fires if the website "Click to call" conversion label is available.
 * Intentionally does NOT fire until that label is provided.
 */
export function trackCall(): void {
  if (CALL_CONVERSION_LABEL) {
    fire(CALL_CONVERSION_LABEL);
  }
}

/**
 * Fire when the user clicks any WhatsApp link.
 * Google event snippet:
 * gtag('event', 'conversion', {'send_to': 'AW-804627233/_lONCI2b3JUdEKHG1v8C'});
 */
export function trackWhatsApp(): void {
  fire(WHATSAPP_LABEL);
}

/**
 * Fire ONLY after a real booking request succeeds server-side (HTTP 2xx from a backend API).
 * NEVER call this on a toast, on form-submit without a response, or on the "Request a callback"
 * path unless that path is backed by a real submission API.
 *
 * This site currently has NO backend booking API on the callback path. Until one is wired up,
 * this function must remain uncalled on that path to avoid false conversion signals.
 *
 * Google event snippet:
 * gtag('event', 'conversion', {
 *   'send_to': 'AW-804627233/bbZkCPKY5ZUdEKHG1v8C',
 *   'value': 1.0,
 *   'currency': 'INR'
 * });
 */
export function trackBookingForm(): void {
  fire(BOOKING_FORM_LABEL, {
    value: 1.0,
    currency: "INR",
  });
}
