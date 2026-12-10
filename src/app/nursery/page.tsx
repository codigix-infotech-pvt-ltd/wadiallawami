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

const title = "Plant Nursery in Oman | Wadi Al Lawami Nursery";
const description =
  "Explore indoor, outdoor, flowering plants, palms and fruit trees at Wadi Al Lawami's plant nursery in Oman. Locally acclimatised plants for homes and projects.";
const pageUrl = "https://www.wadiallawami.om/nursery/";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  keywords:
    "Plant Nursery in Oman, Nursery in Oman, Plants in Oman, Indoor Plants Oman, Outdoor Plants Oman, Flowering Plants Oman, Palm Trees Oman, Fruit Trees Oman, Garden Plants Oman, Ornamental Plants Oman",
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
        alt: "Wadi Al Lawami Botanical Nursery Oman",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description:
      "Explore indoor, outdoor, flowering plants, palms and fruit trees at Wadi Al Lawami's plant nursery in Oman.",
    images: ["/images/about_heritage_nursery.webp"],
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
      about: { "@type": "Thing", name: "Plant Nursery and Garden Plants" },
      inLanguage: "en",
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.wadiallawami.om/" },
        { "@type": "ListItem", position: 2, name: "Nursery", item: pageUrl },
      ],
    },
  ],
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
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
