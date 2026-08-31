import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import {
  GoogleTagManager,
  GoogleTagManagerNoScript,
} from "@/components/analytics/GoogleTagManager";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { JsonLd } from "@/components/seo/JsonLd";
import { organizationSchema, websiteSchema } from "@/lib/seo/jsonld";
import { SITE, SITE_ORIGIN } from "@/lib/site";
import "./globals.css";

/**
 * §45 — one family, self-hosted by next/font. No render-blocking external
 * stylesheet, no FOIT, and `display: swap` protects the LCP.
 */
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: {
    default: "Webdesign & SEO Bureau Bilzen, Tongeren, Limburg | Solyn Global",
    // Page titles supply their own full string; this only guards untitled routes.
    template: "%s",
  },
  description:
    "Website laten maken of Google Bedrijfsprofiel optimaliseren in Limburg? Solyn Global helpt KMO's in Tongeren, Bilzen, Hasselt en heel Limburg hoger scoren op Google.",
  authors: [{ name: SITE.name }],
  applicationName: SITE.name,
  manifest: "/manifest.json",
  icons: {
    icon: "/images/solyn-logo-a_z-gh_B.webp",
    apple: "/images/solyn-logo-a_z-gh_B.webp",
  },
};

export const viewport: Viewport = {
  themeColor: SITE.themeColor,
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={SITE.lang} className={inter.variable}>
      <head>
        {/* Site-wide entities. Page-level schema references these by @id. */}
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
        <GoogleTagManager />
      </head>
      <body className="flex min-h-screen flex-col font-sans">
        <GoogleTagManagerNoScript />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Naar hoofdinhoud
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
