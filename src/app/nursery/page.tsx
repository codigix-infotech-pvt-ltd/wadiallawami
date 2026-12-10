import type { Metadata } from "next";
import Header from "@/components/Header";
import NurseryHero from "@/components/NurseryHero";
import TrustStrip from "@/components/TrustStrip";
import NurseryWhySurvive from "@/components/NurseryWhySurvive";
import PlantCategories from "@/components/PlantCategories";
import IndoorPlantsGallery from "@/components/IndoorPlantsGallery";
import NurseryShopLook from "@/components/NurseryShopLook";
import NurseryBulkTeaser from "@/components/NurseryBulkTeaser";
import NurseryEnquiryForm from "@/components/NurseryEnquiryForm";
import PopularPlants from "@/components/PopularPlants";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Acclimatized Plants & Botanical Nursery Stock in Oman",
  description:
    "Eight plant categories, all cultivated or hardened on-site for Oman's summer climate. Mature specimen date palms, desert-hardy shrubs, indoor exotics, flowering bougainvillea, and fruit trees in Seeb & Muscat.",
  alternates: {
    canonical: "https://www.wadiallawami.om/nursery",
  },
  openGraph: {
    title: "Acclimatized Plants & Botanical Nursery Stock in Oman | Wadi Al Lawami",
    description:
      "Explore 8 categories of climate-acclimatized plants grown in Oman. Specimen palms, desert-hardy shrubs, and lush exotics at our Seeb nursery facilities.",
    url: "https://www.wadiallawami.om/nursery",
    images: [
      {
        url: "/images/about_heritage_nursery.webp",
        width: 1200,
        height: 630,
        alt: "Wadi Al Lawami Botanical Nursery Oman",
      },
    ],
  },
};


const nurseryCategoryColumn = {
  title: "Nursery Categories",
  links: [
    { label: "Palms", href: "/nursery#categories" },
    { label: "Ornamental Plants", href: "/nursery#categories" },
    { label: "Indoor Plants", href: "/nursery#indoor-plants" },
    { label: "Flowering Plants", href: "/nursery#indoor-plants" },
    { label: "Fruit Plants", href: "/nursery#categories" },
    { label: "Shrubs & Groundcovers", href: "/nursery#indoor-plants" },
    { label: "Seasonal Plants", href: "/nursery#indoor-plants" },
    { label: "Other Nursery Stock", href: "/nursery#indoor-plants" },
  ],
};

export default function NurseryPage() {
  return (
    <main className="overflow-x-hidden">
      <Header />
      <NurseryHero />
      <TrustStrip />
      <NurseryWhySurvive />
      <PlantCategories />
      <IndoorPlantsGallery />
      <NurseryShopLook />
      <NurseryBulkTeaser />
      <NurseryEnquiryForm />
      <PopularPlants />
      <FAQSection />
      <Footer categoryColumn={nurseryCategoryColumn} />
    </main>
  );
}
