import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import { siteContact } from "@/lib/siteContact";

const url = "https://www.wadiallawami.om/privacy-policy";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Wadi Al Lawami International LLC collects, uses, shares and protects your personal information, in line with Oman's Personal Data Protection Law (Royal Decree 6/2022).",
  alternates: { canonical: url },
  openGraph: {
    title: "Privacy Policy | Wadi Al Lawami Oman",
    description:
      "How we collect, use, share and protect your personal information, and your privacy rights under Omani law.",
    url,
  },
};

const email = "walintl@gmail.com";
const phone = "+968 99787825";

type Section = { title: string; intro?: string; items?: string[]; paragraphs?: string[] };

const sections: Section[] = [
  {
    title: "Introduction",
    paragraphs: [
      'Wadi Al Lawami International LLC ("we", "our" or "us") respects your privacy and is committed to protecting your personal information in accordance with applicable data protection laws of the Sultanate of Oman.',
    ],
  },
  {
    title: "Information We Collect",
    intro: "We may collect personal information such as:",
    items: [
      "Name, email address and telephone number.",
      "Company and business details.",
      "Product enquiries and quotation requests.",
      "Delivery and project information.",
      "Messages and documents shared through email or WhatsApp.",
      "Website usage and technical information, where applicable.",
    ],
  },
  {
    title: "How We Use Your Information",
    intro: "We use your information to:",
    items: [
      "Respond to enquiries and quotation requests.",
      "Provide product and service information.",
      "Manage orders, deliveries and customer communication.",
      "Improve our website and services.",
      "Handle complaints and maintain business records.",
      "Meet legal and regulatory requirements.",
      "Send promotional messages where required consent has been obtained.",
    ],
  },
  {
    title: "Information Sharing",
    paragraphs: [
      "We may share information with authorised service providers, including website hosting companies, IT support providers, communication platforms, marketing agencies and delivery partners, where necessary and legally permitted.",
      "We do not sell customer personal information to third parties.",
    ],
  },
  {
    title: "Email and WhatsApp Communication",
    paragraphs: [
      "Information shared through email, telephone or WhatsApp may be used to respond to enquiries and provide customer support. Third-party platforms operate under their own privacy policies.",
      "Customers should avoid sharing passwords or confidential financial information through these channels.",
    ],
  },
  {
    title: "Data Security and Retention",
    paragraphs: [
      "We take reasonable technical and organisational measures to protect personal information against unauthorised access, loss or misuse.",
      "Information is retained only for as long as necessary or as required by applicable law.",
    ],
  },
  {
    title: "Your Privacy Rights",
    paragraphs: [
      "Subject to applicable Omani law, you may request access to, correction or deletion of your personal information, withdraw consent or raise concerns about how your information is processed.",
    ],
  },
  {
    title: "Marketing and Cookies",
    paragraphs: [
      "Promotional communications will be sent where the required consent has been obtained. You may withdraw your marketing consent at any time.",
      "Our website may use cookies to improve functionality and understand website usage, subject to applicable legal requirements.",
    ],
  },
  {
    title: "Third-Party Websites",
    paragraphs: [
      "Our website may contain links to external websites and services. We are not responsible for their independent privacy practices.",
    ],
  },
  {
    title: "Changes to This Policy",
    paragraphs: [
      "We may update this Privacy Policy when necessary. Any changes will be published on our website with the revised date.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="overflow-x-hidden">
      <Header />

      <section className="bg-cream-100 pt-28 pb-16 md:pt-36 md:pb-24">
        <div className="container-page">
          <div className="mx-auto max-w-3xl">
            <Breadcrumb
              tone="dark"
              items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
            />

            <h1 className="mt-5 font-display text-3xl font-medium text-forest-950 sm:text-4xl md:text-[42px]">
              Privacy Policy
            </h1>
            <p className="mt-2 text-[14px] font-semibold text-forest-800">
              Wadi Al Lawami International LLC
            </p>
            <p className="mt-1 text-[13px] text-forest-900/60">Website: https://www.wadiallawami.om/</p>

            <div className="mt-10 space-y-9">
              {sections.map((section, i) => (
                <div key={section.title}>
                  <h2 className="font-display text-xl font-medium text-forest-950 md:text-2xl">
                    {i + 1}. {section.title}
                  </h2>
                  <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-forest-900/80">
                    {section.intro && <p>{section.intro}</p>}
                    {section.items && (
                      <ul className="space-y-2">
                        {section.items.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {section.paragraphs?.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </div>
              ))}

              <div>
                <h2 className="font-display text-xl font-medium text-forest-950 md:text-2xl">
                  11. Contact Us
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-forest-900/80">
                  For privacy-related questions or requests, please contact:
                </p>
                <div className="mt-4 rounded-2xl bg-white p-5 ring-1 ring-forest-900/10 text-[14.5px] leading-relaxed text-forest-950">
                  <p className="font-semibold">Wadi Al Lawami International LLC</p>
                  <p className="mt-2 text-forest-900/80">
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
                    Website:{" "}
                    <a className="font-medium text-emerald-700 hover:underline" href="https://www.wadiallawami.om/">
                      https://www.wadiallawami.om/
                    </a>
                  </p>
                  <p className="text-forest-900/80">Registered Address: {siteContact.address}, Oman</p>
                </div>
                <p className="mt-4 text-[15px] leading-relaxed text-forest-900/80">
                  We handle personal information in accordance with Oman&apos;s Personal Data Protection Law
                  (Royal Decree 6/2022), applicable amendments and regulations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
