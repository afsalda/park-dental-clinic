import type { Metadata } from "next";
import ElamakkaraBookNowClient from "./ElamakkaraBookNowClient";

export const metadata: Metadata = {
  title: "Book Appointment at Park Dental Clinic Elamakkara, Kochi",
  description:
    "Book a same-day dental appointment at Park Dental Clinic, Elamakkara, Kochi. Call +91 81081 07271 or WhatsApp +91 98469 18974. 7 specialist dentists, 4.9 rating.",
  alternates: {
    canonical: "https://www.parkdentalclinics.co.in/elamakkara/book-now",
  },
  openGraph: {
    type: "website",
    title: "Book Now — Park Dental Clinic Elamakkara, Kochi",
    description:
      "Same-day dental appointments at Park Dental Clinic, Elamakkara. Call or WhatsApp to book today.",
    url: "https://www.parkdentalclinics.co.in/elamakkara/book-now",
    images: [
      {
        url: "https://www.parkdentalclinics.co.in/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "Park Dental Clinic Elamakkara — Book Now",
      },
    ],
  },
};

export default function ElamakkaraBookNowPage() {
  return <ElamakkaraBookNowClient />;
}
