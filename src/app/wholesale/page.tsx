import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WholesaleHero from "@/components/wholesale/WholesaleHero";
import PartnerIntro from "@/components/wholesale/PartnerIntro";
import SupplyRange from "@/components/wholesale/SupplyRange";
import VolumeSupplyTiers from "@/components/wholesale/VolumeSupplyTiers";
import ContainerProgram from "@/components/wholesale/ContainerProgram";
import FeaturedProjects from "@/components/wholesale/FeaturedProjects";
import HowWeWork from "@/components/wholesale/HowWeWork";
import SeasonalAndAnnualGrid from "@/components/wholesale/SeasonalAndAnnualGrid";
import ProjectQuoteCTA from "@/components/wholesale/ProjectQuoteCTA";
import ClientsStrip from "@/components/wholesale/ClientsStrip";

const title = "Wholesale Plant & Landscape Supplies in Oman | Wadi Al Lawami";
const description =
  "Source wholesale plants, palms, growing media, irrigation and landscaping supplies in Oman for contractors, resorts and commercial development projects.";
const pageUrl = "https://www.wadiallawami.om/wholesale/";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  keywords:
    "Wholesale Plants Oman, Wholesale Plant Nursery Oman, Wholesale Garden Supplies Oman, Landscaping Supplies Oman, Wholesale Palm Trees Oman, Growing Media Wholesale Oman, Irrigation Supplies Oman, Landscape Materials Oman, Commercial Landscaping Supplies Oman, Wholesale Nursery Oman",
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
        url: "/images/project_luxury_resort.webp",
        width: 1200,
        height: 630,
        alt: "Wadi Al Lawami Wholesale Commercial Projects in Oman",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/project_luxury_resort.webp"],
  },
};

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: title,
      description,
      isPartOf: { "@id": "https://www.wadiallawami.om/#website" },
      about: { "@type": "Thing", name: "Wholesale Plants and Landscaping Supplies" },
      inLanguage: "en",
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.wadiallawami.om/" },
        { "@type": "ListItem", position: 2, name: "Wholesale", item: pageUrl },
      ],
    },
  ],
};

export default function WholesalePage() {
  return (
    <main className="overflow-x-hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Header />
      <WholesaleHero />
      <PartnerIntro />
      <SupplyRange />
      <VolumeSupplyTiers />
      <ContainerProgram />
      <ClientsStrip />
      {/* <FeaturedProjects /> - Hidden as requested */}
      <HowWeWork />
      <SeasonalAndAnnualGrid />
      <ProjectQuoteCTA />
      <Footer />
    </main>
  );
}
