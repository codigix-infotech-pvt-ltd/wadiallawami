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

export const metadata: Metadata = {
  title: "Wadi Al Lawami | Leading Nursery, Plants & Garden Supplies in Oman",
  description:
    "Where Oman comes to grow since 1987. Explore acclimatized specimen date palms, outdoor shrubs, indoor house plants, potting soil blends, terracotta pots, and commercial wholesale project supply across Muscat, Seeb, and surrounding regions.",
  alternates: {
    canonical: "https://www.wadiallawami.om",
  },
  openGraph: {
    title: "Wadi Al Lawami | Leading Nursery, Plants & Garden Supplies in Oman",
    description:
      "Where Oman comes to grow since 1987. Explore acclimatized specimen date palms, outdoor shrubs, indoor house plants, potting soil blends, and commercial wholesale project supply.",
    url: "https://www.wadiallawami.om",
    images: [
      {
        url: "/images/hero_oman_garden.webp",
        width: 1200,
        height: 630,
        alt: "Wadi Al Lawami Nursery in Oman",
      },
    ],
  },
};

export default function Home() {
  return (
    <main className="overflow-x-hidden">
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
      <Locations />
      <BottomCTA />
      <Footer />
    </main>
  );
}
