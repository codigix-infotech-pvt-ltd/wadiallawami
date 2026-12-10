import type { Metadata, Viewport } from "next";
import "./globals.css";
import "@/lib/ensureAssets";
import ScrollReveal from "@/components/ScrollReveal";
import JsonLd from "@/components/JsonLd";
import WelcomeLoader from "@/components/WelcomeLoader";
import GoogleAnalytics from "@/components/GoogleAnalytics";

export const viewport: Viewport = {
  themeColor: "#173426",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.wadiallawami.om"),
  title: {
    default: "Wadi Al Lawami | Plants, Nursery & Garden Supplies in Oman",
    template: "%s | Wadi Al Lawami",
  },
  description:
    "Discover Oman's trusted botanical nursery and garden supplier since 1987. Climate-acclimatized specimen palms, ornamental trees, potting soils, Italian planters, and commercial wholesale project supply across Seeb and Muscat.",
  keywords: [
    "plant nursery oman",
    "plants muscat",
    "specimen palms oman",
    "date palms supply oman",
    "garden supplies seeb",
    "wholesale plant nursery seeb",
    "wholesale plant nursery muscat",
    "landscaping plants oman",
    "potting soil and peat moss oman",
    "indoor plants muscat",
    "outdoor shrubs oman",
    "drip irrigation supplies oman",
    "Wadi Al Lawami",
    "Wadi Al Lawami International LLC",
  ],
  authors: [{ name: "Wadi Al Lawami International LLC", url: "https://www.wadiallawami.om" }],
  creator: "Wadi Al Lawami International LLC",
  publisher: "Wadi Al Lawami International LLC",
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  alternates: {
    canonical: "https://www.wadiallawami.om",
    languages: {
      "en-OM": "https://www.wadiallawami.om",
      "ar-OM": "https://www.wadiallawami.om",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_OM",
    url: "https://www.wadiallawami.om",
    siteName: "Wadi Al Lawami International LLC",
    title: "Wadi Al Lawami | Plants, Nursery & Garden Supplies in Oman",
    description:
      "Where Oman comes to grow. Plants, growing media, irrigation and everyday garden essentials, selected and hardened for the Sultanate's climate since 1987.",
    images: [
      {
        url: "/images/hero_oman_garden.webp",
        width: 1200,
        height: 630,
        alt: "Wadi Al Lawami Nursery & Botanical Landscape in Oman",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Wadi Al Lawami | Plants, Nursery & Garden Supplies in Oman",
    description:
      "Where Oman comes to grow. Plants, growing media, irrigation and everyday garden essentials, selected and hardened for the Sultanate's climate since 1987.",
    images: ["/images/hero_oman_garden.webp"],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "Horticulture & Agriculture",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <JsonLd />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,400;1,9..144,500&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <GoogleAnalytics />
        <WelcomeLoader />
        <ScrollReveal />
        {children}
      </body>
    </html>
  );
}

