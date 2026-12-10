import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles, MessageCircle } from "lucide-react";
import { siteContact } from "@/lib/siteContact";

export default function AboutClosingCTA() {
  return (
    <section className="bg-cream-100 py-16 md:py-22">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-3xl bg-forest-950 p-8 sm:p-12 md:p-16 text-center shadow-2xl reveal-on-scroll">
          {/* Background Photography */}
          <div className="absolute inset-0">
            <Image
              src="/images/space_villa_garden.webp"
              alt="Lush green garden landscape in Oman"
              fill
              sizes="100vw"
              className="object-cover object-center opacity-30 transform scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/85 to-forest-950/60" />
          </div>

          <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/20 px-3.5 py-1 text-xs font-bold text-emerald-300 border border-emerald-400/30 mb-4">
              <Sparkles className="h-3.5 w-3.5" />
              For a Greener Tomorrow
            </div>

            <h2 className="font-display text-3xl sm:text-4xl md:text-[42px] font-medium text-white leading-tight">
              Let&apos;s Grow a Greener Oman Together
            </h2>

            <p className="mt-4 text-[15.5px] leading-relaxed text-cream-100/90">
              Whether you&apos;re a home gardener, landscaper or working on a large project, we&apos;re here to support you with the right plants, products and advice.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-8 py-3.5 text-sm font-bold text-forest-950 shadow-xl shadow-emerald-950/40 transition-all duration-200 hover:bg-emerald-400 hover:scale-[1.03] active:scale-95"
              >
                Contact Us
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={siteContact.whatsappSalesHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-md border border-white/30 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-white/25 hover:border-white/50"
              >
                <MessageCircle className="h-4 w-4 text-emerald-300" />
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

