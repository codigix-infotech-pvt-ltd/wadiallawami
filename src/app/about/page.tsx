import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AboutHero from "@/components/about/AboutHero";
import WhoWeAre from "@/components/about/WhoWeAre";
import StoryBanner from "@/components/StoryBanner";
import MissionVision from "@/components/about/MissionVision";
import OurValues from "@/components/about/OurValues";
import OurPeople from "@/components/about/OurPeople";
import Leadership from "@/components/about/Leadership";
import AboutClosingCTA from "@/components/about/AboutClosingCTA";

const title = "About Wadi Al Lawami | Nursery & Garden Supplier in Oman";
const description =
  "Discover Wadi Al Lawami's horticultural heritage since 1987, supplying quality plants, garden products and commercial landscaping supplies across Oman.";
const pageUrl = "https://www.wadiallawami.om/about/";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  keywords:
    "Wadi Al Lawami, About Wadi Al Lawami, Plant Nursery Oman, Garden Supplier Oman, Horticulture Oman, Landscaping Supplies Oman, Garden Products Oman, Plants Supplier Oman, Nursery Company Oman, Landscaping Company Oman",
  robots: { index: true, follow: true },
  alternates: { canonical: pageUrl },
  openGraph: {
    type: "website",
    title,
    description,
    url: pageUrl,
    siteName: "Wadi Al Lawami",
    images: [
      {
        url: "/images/about_heritage_nursery.webp",
        width: 1200,
        height: 630,
        alt: "Wadi Al Lawami heritage nursery in Oman",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/about_heritage_nursery.webp"],
  },
};

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: title,
      description,
      isPartOf: { "@id": "https://www.wadiallawami.om/#website" },
      about: { "@id": "https://www.wadiallawami.om/#organization" },
      inLanguage: "en",
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.wadiallawami.om/" },
        { "@type": "ListItem", position: 2, name: "About", item: pageUrl },
      ],
    },
  ],
};

export default function AboutPage() {
  return (
    <main className="overflow-x-hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Header />
      <AboutHero />
      <WhoWeAre />
      <StoryBanner />
      <MissionVision />
      <OurValues />
      <OurPeople />
      <Leadership />
      <AboutClosingCTA />
      <Footer />
    </main>
  );
}
