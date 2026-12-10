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

export const metadata: Metadata = {
  title: "About Our Story, Heritage & Leadership in Oman",
  description:
    "Wadi Al Lawami has been a trusted name in plants, nursery and garden supplies in Oman for over three decades, helping individuals, landscapers and businesses across the Sultanate create greener, healthier and more beautiful spaces.",
  alternates: {
    canonical: "https://www.wadiallawami.om/about",
  },
  openGraph: {
    title: "About Our Story, Heritage & Leadership in Oman | Wadi Al Lawami",
    description:
      "Rooted in Oman since 1987. Discover our farming history, nursery facilities in Seeb & Muscat, and leadership team.",
    url: "https://www.wadiallawami.om/about",
    images: [
      {
        url: "/images/about_heritage_nursery.webp",
        width: 1200,
        height: 630,
        alt: "Wadi Al Lawami Agricultural Heritage in Oman",
      },
    ],
  },
};

export default function AboutPage() {
  return (
    <main className="overflow-x-hidden">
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
