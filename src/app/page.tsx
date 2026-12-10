import type { Metadata } from "next";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import PartnerLogoBanner from "@/components/PartnerLogoBanner";
import CategoryGrid from "@/components/CategoryGrid";
import Timeline from "@/components/Timeline";
import StatementBreak from "@/components/StatementBreak";
import IdeasForSpace from "@/components/IdeasForSpace";
import OurJourney from "@/components/about/OurJourney";
import NurseryGallery from "@/components/NurseryGallery";
import GardenFinder from "@/components/GardenFinder";
import WhyOurPlants from "@/components/WhyOurPlants";
import AdviceCTA from "@/components/AdviceCTA";
import Locations from "@/components/Locations";
import BottomCTA from "@/components/BottomCTA";
import Footer from "@/components/Footer";

const title = "Plant Nursery & Garden Supplies in Oman | Wadi Al Lawami";
const description =
  "Explore plants, pots, seeds, growing media, irrigation and garden supplies in Oman. Wadi Al Lawami serves homes, landscapers and commercial projects.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  keywords:
    "Plant Nursery in Oman, Garden Supplies in Oman, Plants in Oman, Gardening Supplies Oman, Plant Pots in Oman, Seeds in Oman, Growing Media Oman, Irrigation Supplies Oman, Landscaping Supplies Oman",
  robots: { index: true, follow: true },
  alternates: { canonical: "https://www.wadiallawami.om/" },
  openGraph: {
    type: "website",
    title,
    description:
      "Explore quality plants, pots, seeds, growing media, irrigation and garden supplies in Oman for homes, landscapers and commercial projects.",
    url: "https://www.wadiallawami.om/",
    siteName: "Wadi Al Lawami",
    images: [
      {
        url: "/images/hero_oman_garden.webp",
        width: 1200,
        height: 630,
        alt: "Wadi Al Lawami Nursery in Oman",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description:
      "Explore plants, pots, seeds, growing media, irrigation and garden supplies in Oman.",
    images: ["/images/hero_oman_garden.webp"],
  },
};

// Organization and WebSite nodes already come from the global JsonLd in layout.tsx;
// this adds the home WebPage node that references them.
const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://www.wadiallawami.om/#webpage",
  url: "https://www.wadiallawami.om/",
  name: title,
  description,
  isPartOf: { "@id": "https://www.wadiallawami.om/#website" },
  about: { "@id": "https://www.wadiallawami.om/#organization" },
  inLanguage: "en",
};

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <Header />
      <Hero />
      <PartnerLogoBanner />
      <CategoryGrid />
      <Timeline />
      <StatementBreak />
      <IdeasForSpace />
      <OurJourney />
      <NurseryGallery />
      <GardenFinder />
      <WhyOurPlants />
      <AdviceCTA />
      {/* FAQ hidden for now. To restore, import FAQSection and omanGardenFaqs and render:
          <FAQSection faqs={omanGardenFaqs} eyebrow="Buying Guide"
            heading="Plants & Garden Supplies in Seeb and Muscat: Your Questions" withSchema /> */}
      <Locations />
      <BottomCTA />
      <Footer />
    </main>
  );
}
