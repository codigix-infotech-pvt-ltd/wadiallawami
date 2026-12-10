import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactHero from "@/components/contact/ContactHero";
import GetInTouch from "@/components/contact/GetInTouch";
import OurLocations from "@/components/contact/OurLocations";
import EnquiryForm from "@/components/contact/EnquiryForm";
import ExpertAdviceBanner from "@/components/contact/ExpertAdviceBanner";

const title = "Contact Wadi Al Lawami | Nursery & Garden Centre in Oman";
const description =
  "Contact Wadi Al Lawami for plants, garden supplies, wholesale enquiries and expert guidance. Visit our garden centres in Seeb and Mabelah, Muscat, Oman.";
const pageUrl = "https://www.wadiallawami.om/contact/";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  keywords:
    "Contact Wadi Al Lawami, Plant Nursery Oman Contact, Garden Centre Muscat, Nursery Seeb Oman, Nursery Mabelah Oman, Garden Supplies Oman, Wholesale Plants Oman, Plant Supplier Muscat, Garden Centre Oman, Landscaping Supplies Oman",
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
        url: "/images/contact_location.webp",
        width: 1200,
        height: 630,
        alt: "Wadi Al Lawami nursery and garden centre locations in Oman",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/contact_location.webp"],
  },
};

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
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
        { "@type": "ListItem", position: 2, name: "Contact", item: pageUrl },
      ],
    },
  ],
};

export default function ContactPage() {
  return (
    <main className="overflow-x-hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Header />
      <ContactHero />
      <GetInTouch />
      <OurLocations />
      <EnquiryForm />
      <ExpertAdviceBanner />
      <Footer />
    </main>
  );
}
