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

export const metadata: Metadata = {
  title: "Commercial Wholesale Plant Supply & Project BOQ Solutions in Oman",
  description:
    "Reliable plant, soil blend, and irrigation hardware supply for commercial contractors, hospitality developers, and municipal greening across the Sultanate of Oman. Dedicated fleet logistics and custom container media.",
  alternates: {
    canonical: "https://www.wadiallawami.om/wholesale",
  },
  openGraph: {
    title: "Commercial Wholesale Plant Supply & Project BOQ Solutions in Oman | Wadi Al Lawami",
    description:
      "Reliable plant supply, custom soil blending, and container logistics for commercial contractors and master developers across Oman.",
    url: "https://www.wadiallawami.om/wholesale",
    images: [
      {
        url: "/images/project_luxury_resort.webp",
        width: 1200,
        height: 630,
        alt: "Wadi Al Lawami Wholesale Commercial Projects in Oman",
      },
    ],
  },
};


export default function WholesalePage() {
  return (
    <main className="overflow-x-hidden">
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
