import type { ReactNode } from "react";
import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const rawUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.promopartnersmarketing.com").trim();
const baseUrl = rawUrl.startsWith("http://") || rawUrl.startsWith("https://") ? rawUrl : `https://${rawUrl}`;

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "PromoPartners — Best Digital Marketing & Branding Agency in Haridwar",
    template: "%s | PromoPartners",
  },
  description:
    "PromoPartners is the best digital marketing agency in Haridwar, delivering ROI-driven Meta ads, branding, web design, and growth strategies across India.",
  keywords: [
    "best marketing agency in Haridwar",
    "digital marketing agency in Haridwar",
    "social media marketing Haridwar",
    "web design agency Haridwar",
    "branding agency Uttarakhand",
    "creative agency",
    "UI UX design",
    "web development",
    "growth marketing",
    "PromoPartners",
  ],
  authors: [{ name: "PromoPartners", url: baseUrl }],
  creator: "PromoPartners",
  publisher: "PromoPartners",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: baseUrl,
    siteName: "PromoPartners",
    title: "PromoPartners — Best Digital Marketing & Branding Agency in Haridwar",
    description:
      "Full-service digital marketing, creative branding, and web design agency in Haridwar helping businesses scale across India.",
    images: [
      {
        url: "/images/promo-agency-showcase.jpg",
        width: 1200,
        height: 900,
        alt: "PromoPartners — Best Digital Marketing Agency in Haridwar",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PromoPartners — Best Digital Marketing Agency in Haridwar",
    description:
      "ROI-driven digital marketing, bespoke web design, and strategic branding in Haridwar.",
    images: ["/images/promo-agency-showcase.jpg"],
    creator: "@promopartners",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "PromoPartners",
  url: baseUrl,
  logo: `${baseUrl}/images/promo-agency-showcase.jpg`,
  image: `${baseUrl}/images/promo-agency-showcase.jpg`,
  description:
    "Best digital marketing, creative branding, and web design agency in Haridwar, Uttarakhand.",
  email: "hello@promopartnersmarketing.com",
  telephone: "+91-7668191106",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Haridwar",
    addressRegion: "Uttarakhand",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 29.9457,
    longitude: 78.1642,
  },
  areaServed: [
    { "@type": "City", name: "Haridwar" },
    { "@type": "State", name: "Uttarakhand" },
    { "@type": "Country", name: "India" },
  ],
  priceRange: "$$",
  sameAs: [
    "https://www.instagram.com/promopartnersindia/",
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
