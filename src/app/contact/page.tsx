import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactHero from "@/components/contact/ContactHero";
import GetInTouch from "@/components/contact/GetInTouch";
import OurLocations from "@/components/contact/OurLocations";
import EnquiryForm from "@/components/contact/EnquiryForm";
import ExpertAdviceBanner from "@/components/contact/ExpertAdviceBanner";

export const metadata: Metadata = {
  title: "Contact Us & Visit Our Nurseries in Seeb and Muscat",
  description:
    "Get in touch with Wadi Al Lawami. Visit our Seeb retail garden center and wholesale grounds, submit a project BOQ enquiry, or reach our horticulturists via phone or WhatsApp.",
  alternates: {
    canonical: "https://www.wadiallawami.om/contact",
  },
  openGraph: {
    title: "Contact Us & Visit Our Nurseries in Seeb and Muscat | Wadi Al Lawami",
    description:
      "Get in touch with Wadi Al Lawami. Visit our Seeb showroom and nursery grounds, or chat directly on WhatsApp with our plant specialists.",
    url: "https://www.wadiallawami.om/contact",
    images: [
      {
        url: "/images/contact_location.webp",
        width: 1200,
        height: 630,
        alt: "Wadi Al Lawami Contact Location Seeb Oman",
      },
    ],
  },
};


export default function ContactPage() {
  return (
    <main className="overflow-x-hidden">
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
