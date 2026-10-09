"use client";

import { trackCall, trackWhatsApp } from "../lib/track";

/**
 * Mobile-only sticky bottom bar shown on every page.
 * Hidden on ≥ 768 px via CSS (md:hidden equivalent).
 */
export default function StickyBar() {
  return (
    <div
      id="sticky-bar"
      aria-label="Quick contact"
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 9999,
        display: "flex",
        gap: 0,
        /* Hide on desktop — mirrors Tailwind md:hidden */
      }}
      className="sticky-bar"
    >
      {/* Call Now */}
      <a
        id="sticky-call-btn"
        href="tel:+918108107271"
        className="sticky-bar-call"
        aria-label="Call Park Dental Clinic"
        onClick={trackCall}
      >
        {/* Phone icon */}
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
        <span>Call Now</span>
      </a>

      {/* WhatsApp */}
      <a
        id="sticky-whatsapp-btn"
        href="https://wa.me/919846918974?text=Hi%20Park%20Dental%20Clinic%2C%20I%20would%20like%20to%20book%20an%20appointment."
        target="_blank"
        rel="noopener noreferrer"
        className="sticky-bar-whatsapp"
        aria-label="Chat on WhatsApp"
        onClick={trackWhatsApp}
      >
        {/* WhatsApp icon */}
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.413 9.863-9.847.001-2.63-1.019-5.101-2.872-6.958-1.85-1.856-4.322-2.874-6.941-2.875-5.44.001-9.866 4.417-9.87 9.851-.001 1.776.477 3.51 1.385 5.048L2.013 21.75l6.096-1.597z" />
        </svg>
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
