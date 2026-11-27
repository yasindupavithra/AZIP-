import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/lib/languageContext";
import { SITE_URL, SITE_NAME, DEFAULT_OG_IMAGE } from "@/lib/seo";

const DEFAULT_DESCRIPTION =
  "Official online store of AZIP.lk (AZip Store) in Kandy & Colombo, Sri Lanka. Shop school textbooks, Atlas CR exercise books, stationery, art supplies, Casio calculators, and electronics with islandwide delivery.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: {
    default: "AZIP.lk | AZip Store – School Books, Stationery & Electronics Sri Lanka",
    template: "%s | AZIP.lk",
  },
  description: DEFAULT_DESCRIPTION,
  keywords: [
    "azip",
    "azip.lk",
    "AZip Store",
    "AZIP Sri Lanka",
    "school books Sri Lanka",
    "stationery Kandy",
    "Atlas CR books",
    "Casio calculators Sri Lanka",
    "online bookshop Sri Lanka",
    "educational materials",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_LK",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "AZIP.lk | School Books, Stationery & Electronics Store Sri Lanka",
    description: DEFAULT_DESCRIPTION,
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 512,
        height: 512,
        alt: "AZIP.lk Store",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AZIP.lk | AZip Store Sri Lanka",
    description: DEFAULT_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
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
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/azip-logo.png",
  },
};

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      alternateName: ["AZip Store", "AZIP", "azip.lk"],
      potentialAction: {
        "@type": "SearchAction",
        target: `${SITE_URL}/products?search={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "BookStore",
      "@id": `${SITE_URL}/#store`,
      name: "AZIP.lk (AZip Store)",
      url: SITE_URL,
      logo: `${SITE_URL}/azip-logo.png`,
      image: `${SITE_URL}/azip-logo.png`,
      email: "info@azip.lk",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Peradeniya Road",
        addressLocality: "Kandy",
        postalCode: "20000",
        addressCountry: "LK",
      },
      areaServed: "LK",
      priceRange: "LKR",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <style
          dangerouslySetInnerHTML={{
            __html: '*, *::before, *::after { border-radius: 0px !important; }',
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(STRUCTURED_DATA),
          }}
        />
      </head>
      <body>
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
