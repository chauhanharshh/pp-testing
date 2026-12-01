import type { ReactNode } from "react";
import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const rawUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.promopartnersmarketing.com").trim();
const baseUrl = rawUrl.startsWith("http://") || rawUrl.startsWith("https://") ? rawUrl : `https://${rawUrl}`;

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "PromoPartners — Creative Branding, Web Design & Digital Growth Agency",
    template: "%s | PromoPartners",
  },
  description:
    "PromoPartners is a creative digital agency delivering bespoke web design, brand identity systems, high-performance development, and growth marketing.",
  keywords: [
    "creative agency",
    "branding agency",
    "web design",
    "UI UX design",
    "digital marketing",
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
    locale: "en_US",
    url: baseUrl,
    siteName: "PromoPartners",
    title: "PromoPartners — Creative Branding, Web Design & Digital Growth Agency",
    description:
      "We craft high-impact brands, bespoke websites, and growth-driven digital marketing campaigns for forward-thinking businesses.",
    images: [
      {
        url: "/images/promo-agency-showcase.jpg",
        width: 1200,
        height: 900,
        alt: "PromoPartners Creative Agency Showcase",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PromoPartners — Creative Branding & Web Design Agency",
    description:
      "Bespoke web design, strategic branding, and scalable digital growth campaigns.",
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
    "High-impact creative digital marketing, brand identity, and web design agency.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Haridwar",
    addressRegion: "Uttarakhand",
    addressCountry: "IN",
  },
  telephone: "+91-7668191106",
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
