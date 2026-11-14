import type { ReactNode } from "react";
import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

export const metadata: Metadata = {
  title: {
    default: "PromoPartners Marketing",
    template: "%s | PromoPartners Marketing",
  },
  description: "PromoPartners Marketing — A creative digital agency delivering branding, UI/UX design, web development and design support.",
  keywords: ["marketing", "branding", "UI/UX design", "web development", "digital agency"],
  authors: [{ name: "PromoPartners Marketing" }],
  openGraph: {
    title: "PromoPartners Marketing",
    description: "A creative digital agency delivering results through design.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
