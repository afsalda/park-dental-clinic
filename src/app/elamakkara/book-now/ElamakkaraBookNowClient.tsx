"use client";

import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
import BookingModal from "../../../components/BookingModal";
import DoctorModal from "../../../components/DoctorModal";
import PrivacyModal from "../../../components/PrivacyModal";
import SuccessToast from "../../../components/SuccessToast";
import ScrollObserver from "../../../components/ScrollObserver";
import { useBooking } from "../../../context/BookingContext";
import { trackCall, trackWhatsApp } from "../../../lib/track";

export default function ElamakkaraBookNowClient() {
  const { openBooking } = useBooking();

  return (
    <>
      <ScrollObserver />
      <Header />

      <main id="main-content" className="page-wrapper" style={{ paddingTop: "var(--space-2xl)" }}>
        {/* ── ABOVE-THE-FOLD HERO ─────────────────────────────────── */}
        <section
          aria-label="Book your dental appointment in Elamakkara"
          style={{
            background: "linear-gradient(135deg, #0e7490 0%, #0891b2 55%, #06b6d4 100%)",
            color: "#fff",
            padding: "48px 20px 56px",
            textAlign: "center",
          }}
        >
          <div style={{ maxWidth: "600px", margin: "0 auto" }}>
            <span
              style={{
                display: "inline-block",
                background: "rgba(255,255,255,0.18)",
                color: "#fff",
                fontWeight: 600,
                fontSize: "13px",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                padding: "5px 14px",
                borderRadius: "20px",
                marginBottom: "16px",
              }}
            >
              ✦ Elamakkara, Kochi
            </span>

            <h1
              style={{
                fontSize: "clamp(26px, 6vw, 40px)",
                fontWeight: 800,
                fontFamily: "var(--font-heading)",
                lineHeight: 1.2,
                margin: "0 0 12px",
              }}
            >
              Park Dental Clinic
              <br />
              <span style={{ fontSize: "0.7em", fontWeight: 600, opacity: 0.88 }}>
                Book Now — Same-Day Appointments Available
              </span>
            </h1>

            <p
              style={{
                fontSize: "16px",
                lineHeight: 1.6,
                opacity: 0.92,
                margin: "0 0 32px",
              }}
            >
              Opposite More Supermarket, Punnackal, Elamakkara · Mon–Fri 10 AM–1:30 PM & 4:30–8 PM · Sat 10 AM–7:30 PM
            </p>

            {/* ── TAP-TO-CALL (above the fold) ── */}
            <a
              id="elamakkara-tap-to-call"
              href="tel:+918108107271"
              className="tap-to-call-hero"
              onClick={trackCall}
              aria-label="Tap to call Park Dental Clinic"
            >
              <span className="tap-to-call-pulse" aria-hidden="true">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </span>
              Call Now — 081081 07271
            </a>

            {/* WhatsApp quick-link */}
            <div style={{ marginTop: "16px" }}>
              <a
                id="elamakkara-whatsapp-link"
                href="https://wa.me/919846918974?text=Hi%20Park%20Dental%20Clinic%2C%20I%20would%20like%20to%20book%20an%20appointment%20at%20your%20Elamakkara%20clinic."
                target="_blank"
                rel="noopener noreferrer"
                onClick={trackWhatsApp}
                style={{
                  color: "#fff",
                  textDecoration: "underline",
                  fontSize: "15px",
                  fontWeight: 500,
                  opacity: 0.88,
                }}
                aria-label="Book via WhatsApp"
              >
                Or book via WhatsApp →
              </a>
            </div>
          </div>
        </section>

        {/* ── QUICK INFO STRIP ─────────────────────────────────────── */}
        <div
          style={{
            background: "var(--color-surface, #f8fafc)",
            borderBottom: "1px solid var(--color-border, #e2e8f0)",
            padding: "20px",
          }}
        >
          <div
            style={{
              maxWidth: "700px",
              margin: "0 auto",
              display: "flex",
              flexWrap: "wrap",
              gap: "16px 32px",
              justifyContent: "center",
              fontSize: "14px",
              color: "var(--color-text-secondary)",
            }}
          >
            <span>📍 Elamakkara, Kochi 682026</span>
            <span>⭐ 4.9 · 868 reviews on JustDial</span>
            <span>🦷 7 dental specialists</span>
            <span>🕙 Mon–Fri 10 AM–1:30 PM & 4:30–8 PM · Sat 10 AM–7:30 PM</span>
          </div>
        </div>

        {/* ── BOOK ONLINE FORM (CTA) ───────────────────────────────── */}
        <div className="section-row">
          <div
            className="section-inner"
            style={{ maxWidth: "680px", margin: "0 auto", padding: "40px 20px" }}
          >
            <h2
              style={{
                fontSize: "clamp(20px, 4vw, 28px)",
                fontWeight: 700,
                fontFamily: "var(--font-heading)",
                marginBottom: "8px",
                textAlign: "center",
              }}
            >
              Book an Appointment Online
            </h2>
            <p
              style={{
                textAlign: "center",
                color: "var(--color-text-secondary)",
                marginBottom: "32px",
                fontSize: "15px",
              }}
            >
              Fill in the 3-step form and we&apos;ll confirm your slot shortly.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <button
                id="elamakkara-book-online-btn"
                className="btn btn-primary btn-lg"
                style={{ width: "100%", justifyContent: "center" }}
                onClick={() => openBooking()}
              >
                Book Appointment Online
                <svg
                  className="btn-icon"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 15L15 5M15 5H8M15 5V12" />
                </svg>
              </button>

              {/* Secondary: call */}
              <a
                id="elamakkara-call-secondary"
                href="tel:+918108107271"
                className="btn btn-outline"
                style={{ width: "100%", justifyContent: "center", textAlign: "center" }}
                onClick={trackCall}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ flexShrink: 0 }}
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                Call +91 81081 07271
              </a>

              {/* Secondary: WhatsApp */}
              <a
                id="elamakkara-wa-secondary"
                href="https://wa.me/919846918974?text=Hi%20Park%20Dental%20Clinic%2C%20I%20would%20like%20to%20book%20an%20appointment%20at%20your%20Elamakkara%20clinic."
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
                style={{
                  width: "100%",
                  justifyContent: "center",
                  textAlign: "center",
                  background: "#25d366",
                  color: "#fff",
                  border: "none",
                }}
                onClick={trackWhatsApp}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  style={{ flexShrink: 0 }}
                >
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.413 9.863-9.847.001-2.63-1.019-5.101-2.872-6.958-1.85-1.856-4.322-2.874-6.941-2.875-5.44.001-9.866 4.417-9.87 9.851-.001 1.776.477 3.51 1.385 5.048L2.013 21.75l6.096-1.597z" />
                </svg>
                WhatsApp +91 98469 18974
              </a>
            </div>

            {/* Trust badges */}
            <div
              style={{
                marginTop: "32px",
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
                gap: "16px",
                textAlign: "center",
              }}
            >
              {[
                { icon: "🦷", label: "7 Specialist Dentists" },
                { icon: "⭐", label: "4.9 Rating · 868 Reviews" },
                { icon: "🛡️", label: "Strict Sterilization" },
                { icon: "📅", label: "Same-Day Bookings" },
              ].map(({ icon, label }) => (
                <div
                  key={label}
                  style={{
                    background: "var(--color-surface, #f8fafc)",
                    border: "1px solid var(--color-border, #e2e8f0)",
                    borderRadius: "12px",
                    padding: "16px 12px",
                    fontSize: "13px",
                    color: "var(--color-text-secondary)",
                    fontWeight: 500,
                  }}
                >
                  <div style={{ fontSize: "24px", marginBottom: "6px" }}>{icon}</div>
                  {label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />

      {/* Modals & Overlay triggers */}
      <BookingModal />
      <DoctorModal />
      <PrivacyModal />
      <SuccessToast />
    </>
  );
}
