import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";

export interface Faq {
  q: string;
  a: string;
}

const nurseryFaqs: Faq[] = [
  {
    q: "Do you sell plants year-round?",
    a: "Yes. Our range shifts with the seasons, so what's available in summer differs from winter. Enquire with our team for what's currently in stock.",
  },
  {
    q: "Do you deliver plants?",
    a: "We can arrange delivery across Muscat and beyond for both individual orders and larger project quantities. Contact us with your location and order size for a delivery quote.",
  },
  {
    q: "Can I visit the nursery?",
    a: "Yes, both our Seeb and Mabelah sites are open for visits. Come browse in person and our team can help you choose plants suited to your space.",
  },
  {
    q: "Can you supply plants for large projects?",
    a: "Yes. We regularly supply landscapers, contractors, hotels and developments with bulk plant orders. Reach out via our project supply enquiry for volume pricing.",
  },
];

export default function FAQSection({
  faqs = nurseryFaqs,
  eyebrow = "FAQs",
  heading = "Common Questions About Our Nursery",
  withSchema = false,
}: {
  faqs?: Faq[];
  eyebrow?: string;
  heading?: string;
  /** Emit FAQPage JSON-LD. Only for FAQs that are fully visible on the page. */
  withSchema?: boolean;
} = {}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <section className="bg-cream-300/50 py-20 md:py-24">
      {withSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      )}
      <div className="container-page">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-forest-600">
              {eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-medium text-forest-950 md:text-[36px]">
              {heading}
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <p className="text-[13px] text-forest-900/60">
              Have a different question?
            </p>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-forest-900/20 px-5 py-2.5 text-[13px] font-semibold text-forest-900/85 transition-colors hover:bg-forest-900/5"
            >
              Contact Us
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {faqs.map((faq) => (
            <details
              key={faq.q}
              className="group rounded-xl bg-white px-5 py-4 ring-1 ring-forest-900/5 open:shadow-sm [&_summary::-webkit-details-marker]:hidden"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                <span className="text-[14px] font-semibold text-forest-950">
                  {faq.q}
                </span>
                <Plus className="h-4 w-4 shrink-0 text-forest-700 transition-transform duration-200 group-open:rotate-45" />
              </summary>
              <p className="mt-3 text-[13.5px] leading-relaxed text-forest-900/65">
                {faq.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
