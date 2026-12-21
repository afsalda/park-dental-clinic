import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { BookingProvider } from "../context/BookingContext";
import SmoothScroll from "../components/SmoothScroll";
import StickyBar from "../components/StickyBar";

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Park Dental Clinic \u2013 Dr. Monish Krishnan | Elamakkara, Kochi",
  description:
    "Park Dental Clinic \u2013 Dr. Monish in Elamakkara, Kochi provides dental implants, root canal treatment, cosmetic dentistry, teeth whitening, braces, aligners and preventive dental care.",
  keywords:
    "dentist kochi, dental clinic kerala, dental implants, cosmetic dentistry, teeth whitening, braces, root canal, family dentist",
  authors: [{ name: "Park Dental Clinic" }],
  alternates: {
    canonical: "https://www.parkdentalclinics.co.in/",
  },
  openGraph: {
    type: "website",
    title: "Park Dental Clinic – Dr. Monish Krishnan | Elamakkara, Kochi",
    description:
      "Experienced specialists, modern technology, and compassionate dental care for your entire family. Book your consultation today.",
    url: "https://www.parkdentalclinics.co.in/",
    images: [
      {
        url: "https://www.parkdentalclinics.co.in/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "Park Dental Clinic – Dr. Monish Krishnan | Elamakkara, Kochi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Park Dental Clinic – Dr. Monish Krishnan | Elamakkara, Kochi",
    description:
      "Experienced specialists, modern technology, and compassionate dental care for your entire family.",
    images: ["https://www.parkdentalclinics.co.in/images/og-image.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.parkdentalclinics.co.in/#organization",
      "name": "Park Dental Clinic - Dr.Monish",
      "url": "https://www.parkdentalclinics.co.in/",
      "logo": "https://www.parkdentalclinics.co.in/logo.png",
      "email": "parkdentalclinicdrmonish@gmail.com",
      "telephone": ["+91 81081 07271", "+91 98469 18974"],
      "foundingDate": "2006-01-02",
      "description": "Premium multi-specialty dental clinic in Kochi, Kerala offering dental implants, cosmetic dentistry, root canal therapy, teeth whitening, braces and aligners, and family dental care. 4.9 rating with 868 reviews on JustDial.",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Ground floor, opposite to More Supermarket, Punnackal, Elamakkara",
        "addressLocality": "Kochi",
        "addressRegion": "Kerala",
        "postalCode": "682026",
        "addressCountry": "IN"
      },
      "sameAs": [
        "https://maps.google.com/maps?cid=1469271675594098994"
      ],
      "employee": [
        {
          "@type": "Person",
          "name": "Dr. Monish Krishnan",
          "jobTitle": "Chief Dental Surgeon",
          "worksFor": { "@id": "https://www.parkdentalclinics.co.in/#organization" }
        },
        {
          "@type": "Person",
          "name": "Dr. Manu M. Das",
          "jobTitle": "Maxillofacial Surgeon",
          "worksFor": { "@id": "https://www.parkdentalclinics.co.in/#organization" }
        },
        {
          "@type": "Person",
          "name": "Dr. Aswani Anil",
          "jobTitle": "Pedodontist",
          "worksFor": { "@id": "https://www.parkdentalclinics.co.in/#organization" }
        },
        {
          "@type": "Person",
          "name": "Dr. Nikhil Julian",
          "jobTitle": "Endodontist",
          "worksFor": { "@id": "https://www.parkdentalclinics.co.in/#organization" }
        },
        {
          "@type": "Person",
          "name": "Dr. Fouzia Ismail",
          "jobTitle": "General Dentist",
          "worksFor": { "@id": "https://www.parkdentalclinics.co.in/#organization" }
        },
        {
          "@type": "Person",
          "name": "Dr. Mathew Jacob",
          "jobTitle": "Endodontist",
          "worksFor": { "@id": "https://www.parkdentalclinics.co.in/#organization" }
        },
        {
          "@type": "Person",
          "name": "Dr. Layana Theodore",
          "jobTitle": "Prosthodontist and Implant Surgeon",
          "worksFor": { "@id": "https://www.parkdentalclinics.co.in/#organization" }
        }
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://www.parkdentalclinics.co.in/#website",
      "url": "https://www.parkdentalclinics.co.in/",
      "name": "Park Dental Clinic",
      "publisher": { "@id": "https://www.parkdentalclinics.co.in/#organization" },
      "potentialAction": {
        "@type": "SearchAction",
        "target": "https://www.parkdentalclinics.co.in/?s={search_term_string}",
        "query-input": "required name=search_term_string"
      }
    },
    {
      "@type": "MedicalClinic",
      "@id": "https://www.parkdentalclinics.co.in/#clinic",
      "name": "Park Dental Clinic - Dr.Monish",
      "url": "https://www.parkdentalclinics.co.in/",
      "description": "Premium multi-specialty dental clinic in Kochi, Kerala with seven specialists offering dental implants, cosmetic dentistry, root canal therapy, teeth whitening, braces and aligners, and family dental care.",
      "image": "https://www.parkdentalclinics.co.in/clinic-image.jpg",
      "priceRange": "$$",
      "telephone": ["+91 81081 07271", "+91 98469 18974"],
      "email": "parkdentalclinicdrmonish@gmail.com",
      "foundingDate": "2006-01-02",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Ground floor, opposite to More Supermarket, Punnackal, Elamakkara",
        "addressLocality": "Kochi",
        "addressRegion": "Kerala",
        "postalCode": "682026",
        "addressCountry": "IN"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": "10.0192",
        "longitude": "76.2902"
      },
      "sameAs": [
        "https://maps.google.com/maps?cid=1469271675594098994"
      ],
      "hasMap": "https://maps.google.com/maps?cid=1469271675594098994",
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          "opens": "10:00",
          "closes": "13:30"
        },
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          "opens": "16:30",
          "closes": "20:00"
        },
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Saturday"],
          "opens": "10:00",
          "closes": "19:30"
        }
      ],
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.9",
        "reviewCount": "868",
        "bestRating": "5",
        "worstRating": "1"
      },
      "medicalSpecialty": [
        "Dentistry",
        "OralSurgery",
        "Endodontics",
        "Orthodontics",
        "PediatricDentistry",
        "Prosthodontics",
        "CosmeticDentistry"
      ],
      "areaServed": {
        "@type": "City",
        "name": "Kochi"
      },
      "parentOrganization": { "@id": "https://www.parkdentalclinics.co.in/#organization" }
    },
    {
      "@type": "Service",
      "@id": "https://www.parkdentalclinics.co.in/#implants",
      "serviceType": "Dental Implants",
      "provider": { "@id": "https://www.parkdentalclinics.co.in/#clinic" },
      "description": "Single tooth implants, full-arch restoration, All-on-4, immediate-load implants, and implant-supported bridges performed by a prosthodontist and implant surgeon."
    },
    {
      "@type": "Service",
      "@id": "https://www.parkdentalclinics.co.in/#cosmetic",
      "serviceType": "Cosmetic Dentistry",
      "provider": { "@id": "https://www.parkdentalclinics.co.in/#clinic" },
      "description": "Porcelain veneers, composite veneers, smile makeovers, dental bonding, and aesthetic contouring."
    },
    {
      "@type": "Service",
      "@id": "https://www.parkdentalclinics.co.in/#rootcanal",
      "serviceType": "Root Canal Therapy",
      "provider": { "@id": "https://www.parkdentalclinics.co.in/#clinic" },
      "description": "Painless single and multi-visit root canal treatments using advanced rotary endodontics and digital imaging, performed by dedicated endodontists."
    },
    {
      "@type": "Service",
      "@id": "https://www.parkdentalclinics.co.in/#whitening",
      "serviceType": "Teeth Whitening",
      "provider": { "@id": "https://www.parkdentalclinics.co.in/#clinic" },
      "description": "In-office laser whitening, custom take-home whitening trays, and professional stain removal treatments."
    },
    {
      "@type": "Service",
      "@id": "https://www.parkdentalclinics.co.in/#orthodontics",
      "serviceType": "Dental Braces and Aligners",
      "provider": { "@id": "https://www.parkdentalclinics.co.in/#clinic" },
      "description": "Traditional metal braces, ceramic braces, self-ligating systems, and clear aligner therapy for all ages."
    },
    {
      "@type": "Service",
      "@id": "https://www.parkdentalclinics.co.in/#hygiene",
      "serviceType": "Routine Check-ups and Hygiene",
      "provider": { "@id": "https://www.parkdentalclinics.co.in/#clinic" },
      "description": "Professional cleanings, plaque and tartar removal, gum health checks, and preventive care plans."
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.parkdentalclinics.co.in/#faqpage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What makes Park Dental Clinic the safest dental clinic in Kochi?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Park Dental Clinic has seven specialists with defined roles, meaning every procedure is performed by someone trained specifically for it. A maxillofacial surgeon handles surgical cases, two endodontists perform root canals with rotary endodontics, and a prosthodontist and implant surgeon manages implant placements. The clinic uses modern digital imaging and follows strict sterilization protocols."
          }
        },
        {
          "@type": "Question",
          "name": "Does Park Dental Clinic treat children?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Park Dental Clinic has a dedicated pedodontist, Dr. Aswani Anil, who specializes in pediatric dental care. Children require different approaches to behavior management, anesthesia, and treatment planning than adults."
          }
        },
        {
          "@type": "Question",
          "name": "Does Park Dental Clinic offer Invisalign or clear aligners?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Park Dental Clinic offers clear aligner therapy alongside traditional metal braces, ceramic braces, and self-ligating systems for all ages."
          }
        },
        {
          "@type": "Question",
          "name": "Where is Park Dental Clinic located?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Park Dental Clinic is located at Ground floor, opposite to More Supermarket, Punnackal, Elamakkara, Kochi, Kerala 682026, India. The clinic is open Monday to Friday 10:00 AM\u20131:30 PM and 4:30 PM\u20138:00 PM, Saturday 10:00 AM\u20137:30 PM, and closed on Sunday."
          }
        },
        {
          "@type": "Question",
          "name": "How do I book an appointment at Park Dental Clinic?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "You can book an appointment online at parkdentalclinics.co.in or call +91 98469 18974 or +91 81081 07271. Online booking is available with a 3-step form to select your service, preferred specialist, and preferred date and time."
          }
        },
        {
          "@type": "Question",
          "name": "What dental services does Park Dental Clinic offer?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Park Dental Clinic offers dental implants (single tooth, full-arch, All-on-4, immediate-load), cosmetic dentistry (veneers, smile makeovers, bonding), root canal therapy with rotary endodontics, teeth whitening (laser and take-home trays), dental braces and clear aligners, and routine check-ups and hygiene care."
          }
        },
        {
          "@type": "Question",
          "name": "Are dental implants safe?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Dental implants at Park Dental Clinic are placed by Dr. Monish, an implant surgeon. The clinic uses modern digital imaging for precise placement and follows strict sterilization protocols aligned with CDC and DCI guidelines."
          }
        }
      ]
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.parkdentalclinics.co.in/#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.parkdentalclinics.co.in/"
        }
      ]
    },
    {
      "@type": "Review",
      "itemReviewed": { "@id": "https://www.parkdentalclinics.co.in/#clinic" },
      "author": { "@type": "Person", "name": "Deepak Kumar" },
      "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" },
      "reviewBody": "I visited Dr. Monish for a wisdom tooth extraction. I was extremely nervous, but he explained the whole process clearly and completed the extraction in less than 10 minutes with absolutely no pain. Excellent doctor and very sanitary clinic!",
      "about": "Wisdom Tooth Extraction"
    },
    {
      "@type": "Review",
      "itemReviewed": { "@id": "https://www.parkdentalclinics.co.in/#clinic" },
      "author": { "@type": "Person", "name": "Ananya R." },
      "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" },
      "reviewBody": "Dr. Monish is very patient and highly skilled. He performed a smile correction with veneers for me, and the result is absolutely natural and beautiful. The staff is polite, and the clinic is equipped with the latest dental technology.",
      "about": "Dental Veneers / Smile Designing"
    },
    {
      "@type": "Review",
      "itemReviewed": { "@id": "https://www.parkdentalclinics.co.in/#clinic" },
      "author": { "@type": "Person", "name": "Jose Joseph" },
      "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" },
      "reviewBody": "I've been visiting Park Dental Clinic for regular scaling and dental check-ups for years. Dr. Mathew Jacob performed a root canal treatment for me recently. It was completely painless and extremely professional. Best dental clinic in Cochin!",
      "about": "Root Canal Treatment"
    },
    {
      "@type": "Review",
      "itemReviewed": { "@id": "https://www.parkdentalclinics.co.in/#clinic" },
      "author": { "@type": "Person", "name": "Meera Nair" },
      "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" },
      "reviewBody": "Excellent pediatric dental care! Took my 7-year-old son to Dr. Aswani Anil for a cavity filling. She was incredibly gentle, friendly, and managed his anxiety so well. Highly recommend this clinic for families.",
      "about": "Pediatric Dental Care"
    },
    {
      "@type": "Review",
      "itemReviewed": { "@id": "https://www.parkdentalclinics.co.in/#clinic" },
      "author": { "@type": "Person", "name": "Siddharth Menon" },
      "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" },
      "reviewBody": "Got my front tooth implant done by Dr. Monish. The surgical procedure was explained thoroughly, and the crown fits perfectly. Highly satisfied with the advanced equipment and care.",
      "about": "Dental Implants"
    },
    {
      "@type": "Review",
      "itemReviewed": { "@id": "https://www.parkdentalclinics.co.in/#clinic" },
      "author": { "@type": "Person", "name": "Riya Mathew" },
      "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" },
      "reviewBody": "Very happy with the teeth whitening treatment. The results are amazing, and the sensitivity was minimal. The clinic is exceptionally clean and comfortable.",
      "about": "Teeth Whitening"
    },
    {
      "@type": "Review",
      "itemReviewed": { "@id": "https://www.parkdentalclinics.co.in/#clinic" },
      "author": { "@type": "Person", "name": "Rahul G. Nair" },
      "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" },
      "reviewBody": "Dr. Mathew Jacob did an excellent job with my root canal. He was very gentle and completed it in two brief sessions. The pain is completely gone.",
      "about": "Root Canal Treatment"
    },
    {
      "@type": "Review",
      "itemReviewed": { "@id": "https://www.parkdentalclinics.co.in/#clinic" },
      "author": { "@type": "Person", "name": "Lakshmi Priya" },
      "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" },
      "reviewBody": "Currently undergoing clear aligner treatment here. The digital scanning process was quick, and the doctors are very precise with their follow-ups. Great experience!",
      "about": "Invisalign / Clear Aligners"
    }
  ]
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  let ratingValue = "5.0";
  let reviewCount = "34";

  try {
    // Fetch the live Google Reviews feed from SociableKit with daily revalidation
    const res = await fetch("https://data.accentapi.com/feed/25694673.json", {
      next: { revalidate: 86400 },
    });
    if (res.ok) {
      const data = await res.json();
      if (data?.bio?.overall_star_rating) {
        ratingValue = Number(data.bio.overall_star_rating).toFixed(1);
      }
      if (data?.bio?.rating_count) {
        reviewCount = data.bio.rating_count.toString();
      }
    }
  } catch (error) {
    console.error("Failed to fetch live Google Reviews rating for schema:", error);
  }

  // Create a deep copy of jsonLd to inject dynamic values
  const dynamicJsonLd = JSON.parse(JSON.stringify(jsonLd));

  // Find Organization and update its description to match live ratings
  const org = dynamicJsonLd["@graph"].find((item: any) => item["@type"] === "Organization");
  if (org) {
    org.description = `Premium multi-specialty dental clinic in Kochi, Kerala offering dental implants, cosmetic dentistry, root canal therapy, teeth whitening, braces and aligners, and family dental care. ${ratingValue} Google rating from ${reviewCount}+ reviews.`;
  }

  // Find MedicalClinic and update its rating and description
  const clinic = dynamicJsonLd["@graph"].find((item: any) => item["@type"] === "MedicalClinic");
  if (clinic) {
    clinic.description = `Premium multi-specialty dental clinic in Kochi, Kerala with seven specialists offering dental implants, cosmetic dentistry, root canal therapy, teeth whitening, braces and aligners, and family dental care. ${ratingValue} Google rating from ${reviewCount}+ reviews.`;
    clinic.aggregateRating = {
      "@type": "AggregateRating",
      "ratingValue": ratingValue,
      "reviewCount": reviewCount, // Keeps it a valid numeric string for SEO validation
      "bestRating": "5",
      "worstRating": "1"
    };
  }

  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable}`}>
      <head>
        {/* Google Search Console Verification */}
        <meta name="google-site-verification" content="bUyC6aCrt6af4PPxkR7VYWeSs4Rqplyk2iBSgbMxoQg" />
        {/* Preconnect to Font Host */}
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* Inline SVG Tooth Favicon */}
        <link
          rel="icon"
          type="image/svg+xml"
          href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Cpath d='M16 2c-3.5 0-6.4 1.2-8.2 3.3C5.9 7.5 5 10.2 5 13c0 2.5.8 4.8 1.8 7 1 2.1 2.2 4.1 3.2 6 .5.9 1 1.8 1.4 2.6.4.8 1 1.4 1.8 1.4s1.4-.6 1.6-1.5c.3-1.2.6-2.6 1.2-3.5.6-.9 1.2-.9 1.8.1.6.9.9 2.3 1.2 3.5.2.9.8 1.5 1.6 1.5s1.3-.6 1.8-1.4c.4-.8.9-1.7 1.4-2.6 1-1.9 2.2-3.9 3.2-6 1-2.2 1.8-4.5 1.8-7 0-2.8-.9-5.5-2.8-7.7C22.4 3.2 19.5 2 16 2z' fill='%230891b2'/%3E%3C/svg%3E"
        />
        {/* Structured Schema Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(dynamicJsonLd) }}
        />
      </head>
      <body>
        {/* Google tag (gtag.js) — loaded on every page */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-804627233"
          strategy="afterInteractive"
        />
        <Script id="gtag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('js', new Date());
            gtag('config', 'AW-804627233');
            gtag('config', 'G-ZWYN1K52F0');
          `}
        </Script>
        <BookingProvider>
          <SmoothScroll>{children}</SmoothScroll>
          <StickyBar />
        </BookingProvider>
      </body>
    </html>
  );
}
