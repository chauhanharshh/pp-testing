import type { ReactNode } from "react";
import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const rawUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.promopartnersmarketing.com").trim();
const baseUrl = rawUrl.startsWith("http://") || rawUrl.startsWith("https://") ? rawUrl : `https://${rawUrl}`;

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "PromoPartners Marketing | Digital Marketing Agency in Haridwar",
    template: "%s | PromoPartners Marketing",
  },
  description:
    "PromoPartners Marketing is a Haridwar digital marketing agency offering social media marketing, Meta ads, branding and web design across India.",
  authors: [{ name: "PromoPartners Marketing", url: baseUrl }],
  creator: "PromoPartners Marketing",
  publisher: "PromoPartners Marketing",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: baseUrl,
    siteName: "PromoPartners Marketing",
    title: "PromoPartners Marketing | Digital Marketing Agency in Haridwar",
    description:
      "PromoPartners Marketing is a Haridwar digital marketing agency offering social media marketing, Meta ads, branding and web design across India.",
    images: [
      {
        url: "/images/promo-agency-showcase.jpg",
        width: 1200,
        height: 900,
        alt: "PromoPartners Marketing — Digital Marketing Agency in Haridwar",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PromoPartners Marketing | Digital Marketing Agency in Haridwar",
    description:
      "PromoPartners Marketing is a Haridwar digital marketing agency offering social media marketing, Meta ads, branding and web design across India.",
    images: ["/images/promo-agency-showcase.jpg"],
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

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "PromoPartners Marketing",
  alternateName: "Promo Partners",
  url: baseUrl,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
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
