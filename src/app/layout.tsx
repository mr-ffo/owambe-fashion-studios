import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SITE_CONFIG } from "@/lib/site-config";

export const viewport: Viewport = {
  themeColor: "#0B0908",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: "Owambe Fashion Studio — Blezstiches Bridal, Festive & Party Tailoring",
    template: "%s | Owambe Fashion Studio",
  },
  description:
    "Luxury Blezstiches tailoring in Ota, Ogun State with worldwide shipping. Custom wedding gowns, bridal & bridesmaid dresses, festive Aso Ebi, office tailoring, and ready-to-wear outfits crafted to your exact measurements.",
  keywords: [
    "Owambe Fashion Studio",
    "Blezstiches tailor Nigeria",
    "wedding dress tailor Ota",
    "bridal gown Lagos",
    "Aso Ebi tailor",
    "festive party wear",
    "custom office wear Nigeria",
    "international tailoring services",
    "ready-to-wear couture",
    "tailor Ogun State",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    title: "Owambe Fashion Studio — Blezstiches Couture for Every Celebration",
    description:
      "Refined Blezstiches tailoring for weddings, festive New Year 2027 celebrations, Aso Ebi, office wear, and ready-to-wear pieces. Local & international fittings.",
    images: [
      {
        url: "/images/hero-festive-gown.jpg",
        width: 900,
        height: 1200,
        alt: "Owambe Fashion Studio festive champagne and obsidian corset gown",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Owambe Fashion Studio — Blezstiches Bridal & Festive Tailoring",
    description:
      "Custom wedding gowns, festive Aso Ebi, executive office wear & ready-to-wear outfits. Crafted in Ota, shipped worldwide.",
    images: ["/images/hero-festive-gown.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE_CONFIG.url}/#business`,
  name: SITE_CONFIG.name,
  description:
    "Expert Blezstiches tailoring for wedding gowns, bridal & bridesmaid dresses, festive party wear, Aso Ebi, office wear, casual outfits, and ready-to-wear pieces. Serving local and international clients.",
  url: SITE_CONFIG.url,
  telephone: SITE_CONFIG.phone,
  priceRange: "From $50",
  image: `${SITE_CONFIG.url}/images/hero-festive-gown.jpg`,
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE_CONFIG.address.street,
    addressLocality: SITE_CONFIG.address.city,
    addressRegion: SITE_CONFIG.address.state,
    postalCode: SITE_CONFIG.address.postalCode,
    addressCountry: SITE_CONFIG.address.countryCode,
  },
  sameAs: [
    SITE_CONFIG.socials.tiktok,
    SITE_CONFIG.socials.instagram,
    SITE_CONFIG.socials.facebook,
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Blezstiches Tailoring Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Bridal & Wedding Couture",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Festive & Aso Ebi Party Wear",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Office & Executive Tailoring",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Ready-to-Wear & Express Fittings",
        },
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans bg-obsidian text-ivory antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
