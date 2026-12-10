import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import { siteContact } from "@/lib/siteContact";

const url = "https://www.wadiallawami.om/terms-and-conditions";
const LAST_UPDATED = "9 December 2026";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms & Conditions for using the Wadi Al Lawami International LLC website, enquiries, quotations, orders, delivery, plant care and returns in the Sultanate of Oman.",
  alternates: { canonical: url },
  openGraph: {
    title: "Terms & Conditions | Wadi Al Lawami Oman",
    description:
      "How enquiries, quotations, orders, delivery, plant care and returns work with Wadi Al Lawami International LLC.",
    url,
  },
};

type Section = { title: string; paragraphs: string[] };

const email = "walintl@gmail.com";
const phone = "+968 99787825";

const sections: Section[] = [
  {
    title: "Introduction",
    paragraphs: [
      'Welcome to the official website of Wadi Al Lawami International LLC ("we", "our" or "us"). These Terms & Conditions govern your use of our website and services. By accessing our website, you agree to comply with these terms.',
    ],
  },
  // 2. Company Information is rendered separately (details list)
  {
    title: "Website Services",
    paragraphs: [
      "Our website provides information about indoor and outdoor plants, ornamental trees, nursery products, gardening supplies, wholesale plant supplies and landscaping services.",
      "The website operates as an informational catalogue and enquiry platform. Customers can request product information, availability and quotations through our contact channels. Online payments and checkout are currently unavailable.",
    ],
  },
  {
    title: "Products and Availability",
    paragraphs: [
      "We make reasonable efforts to ensure that product descriptions, photographs and information are accurate. However, living plants may naturally vary in size, colour, appearance and condition.",
      "All products are subject to availability. Displaying a product on our website does not guarantee its availability. Customers are encouraged to confirm product details and stock with our sales team before ordering.",
    ],
  },
  {
    title: "Enquiries, Quotations and Orders",
    paragraphs: [
      "Customers may contact us through website forms, email, telephone or WhatsApp.",
      "All quotations are subject to their validity period, product availability and agreed commercial conditions. Submitting an enquiry does not confirm an order. An order becomes confirmed only after written acceptance or confirmation by an authorised company representative.",
    ],
  },
  {
    title: "Pricing and Payments",
    paragraphs: [
      "Prices, applicable taxes, delivery charges and payment terms will be confirmed in the relevant quotation or invoice.",
      "Customers must make payments only through officially authorised company payment channels. Our website does not collect online payments or confidential financial information.",
    ],
  },
  {
    title: "Delivery and Collection",
    paragraphs: [
      "Delivery and collection arrangements, charges and estimated dates will be agreed before order confirmation. Customers must provide accurate delivery details and ensure reasonable access to the delivery location.",
    ],
  },
  {
    title: "Plant Care and Responsibility",
    paragraphs: [
      "Plants are natural living products, and their condition may change depending on climate, sunlight, watering, soil and handling.",
      "Customers are responsible for proper plant care after delivery unless maintenance services have been separately agreed. Natural variations do not automatically constitute defects. However, this does not affect statutory rights relating to defective or incorrectly supplied products.",
    ],
  },
  {
    title: "Returns, Refunds and Cancellations",
    paragraphs: [
      "Returns, exchanges, refunds and cancellations will be handled in accordance with applicable Omani laws, including the Consumer Protection Law.",
      "Customers should promptly report damaged, defective, incorrect or non-conforming products, providing relevant order details and photographs where possible.",
      "Eligible consumers may have rights under Article 16 of Oman's Consumer Protection Law to return or exchange goods and receive a refund within 15 days of receipt, subject to applicable legal conditions and exceptions.",
      "Plant-related claims will be assessed based on the condition at delivery, agreed specifications and applicable consumer rights. Order cancellations will depend on processing status and agreed terms.",
      "Nothing in this section limits mandatory consumer rights under Omani law.",
    ],
  },
  {
    title: "Customer Responsibilities",
    paragraphs: [
      "Customers agree to provide accurate information, use the website lawfully, avoid unauthorised access or harmful activities, and respect our intellectual property rights.",
    ],
  },
  {
    title: "Intellectual Property",
    paragraphs: [
      "All website content, including photographs, logos, text, graphics and designs, is owned by or lawfully used by Wadi Al Lawami. Reproduction or commercial use without prior written permission is prohibited.",
    ],
  },
  {
    title: "Third-Party Links and Privacy",
    paragraphs: [
      "Our website may contain links to third-party platforms, including WhatsApp, Google Maps and social media. These platforms operate independently under their own terms and privacy policies.",
      "Personal information submitted through our website or communication channels will be handled according to our Privacy Policy and applicable Omani data protection laws.",
    ],
  },
  {
    title: "Website Availability and Liability",
    paragraphs: [
      "We make reasonable efforts to maintain website availability and accuracy but do not guarantee uninterrupted or error-free access. We reserve the right to update, modify or suspend website content when necessary.",
      "Nothing in these terms excludes liability that cannot legally be excluded under Omani law.",
    ],
  },
  {
    title: "Governing Law and Disputes",
    paragraphs: [
      "These Terms & Conditions are governed by the laws of the Sultanate of Oman. Any disputes shall be subject to the competent courts and authorities of Oman, without affecting mandatory consumer rights.",
    ],
  },
  {
    title: "Changes to These Terms",
    paragraphs: [
      "We reserve the right to update these Terms & Conditions when necessary. Updated versions will be published on our website with the relevant revision date.",
    ],
  },
];

// Numbered as in the source document: section 2 is "Company Information".
const numberOf = (index: number) => (index === 0 ? 1 : index + 2);

const companyDetails: [string, string][] = [
  ["Company Name", "Wadi Al Lawami International LLC"],
  ["Country", "Sultanate of Oman"],
  ["Address", siteContact.address],
  ["Email", email],
  ["Telephone / WhatsApp", phone],
];

export default function TermsPage() {
  return (
    <main className="overflow-x-hidden">
      <Header />

      <section className="bg-cream-100 pt-28 pb-16 md:pt-36 md:pb-24">
        <div className="container-page">
          <div className="mx-auto max-w-3xl">
            <Breadcrumb
              tone="dark"
              items={[{ label: "Home", href: "/" }, { label: "Terms & Conditions" }]}
            />

            <h1 className="mt-5 font-display text-3xl font-medium text-forest-950 sm:text-4xl md:text-[42px]">
              Terms &amp; Conditions
            </h1>
            <p className="mt-2 text-[14px] font-semibold text-forest-800">
              Wadi Al Lawami International LLC
            </p>
            <p className="mt-1 text-[13px] text-forest-900/60">
              Website: https://www.wadiallawami.om/ &nbsp;·&nbsp; Last updated: {LAST_UPDATED}
            </p>

            <div className="mt-10 space-y-9">
              {sections.map((section, i) => (
                <div key={section.title}>
                  <h2 className="font-display text-xl font-medium text-forest-950 md:text-2xl">
                    {numberOf(i)}. {section.title}
                  </h2>
                  <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-forest-900/80">
                    {section.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>

                  {/* 2. Company Information goes right after the introduction */}
                  {i === 0 && (
                    <div className="mt-9">
                      <h2 className="font-display text-xl font-medium text-forest-950 md:text-2xl">
                        2. Company Information
                      </h2>
                      <dl className="mt-3 divide-y divide-forest-900/10 overflow-hidden rounded-2xl bg-white ring-1 ring-forest-900/10">
                        {companyDetails.map(([label, value]) => (
                          <div key={label} className="grid gap-1 px-5 py-3 sm:grid-cols-[200px_1fr]">
                            <dt className="text-[13px] font-semibold text-forest-900/60">{label}</dt>
                            <dd className="text-[14.5px] font-medium text-forest-950">{value}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  )}
                </div>
              ))}

              <div>
                <h2 className="font-display text-xl font-medium text-forest-950 md:text-2xl">
                  16. Contact Us
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-forest-900/80">
                  For questions, enquiries, complaints or further information, please contact:
                </p>
                <div className="mt-4 rounded-2xl bg-white p-5 ring-1 ring-forest-900/10 text-[14.5px] leading-relaxed text-forest-950">
                  <p className="font-semibold">Wadi Al Lawami International LLC</p>
                  <p className="mt-2 text-forest-900/80">
                    Website:{" "}
                    <a className="font-medium text-emerald-700 hover:underline" href="https://www.wadiallawami.om/">
                      https://www.wadiallawami.om/
                    </a>
                  </p>
                  <p className="text-forest-900/80">
                    Email:{" "}
                    <a className="font-medium text-emerald-700 hover:underline" href={`mailto:${email}`}>
                      {email}
                    </a>
                  </p>
                  <p className="text-forest-900/80">
                    Telephone:{" "}
                    <a className="font-medium text-emerald-700 hover:underline" href="tel:+96899787825">
                      {phone}
                    </a>
                  </p>
                  <p className="text-forest-900/80">
                    WhatsApp:{" "}
                    <a
                      className="font-medium text-emerald-700 hover:underline"
                      href="https://wa.me/96899787825"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      96899787825
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
