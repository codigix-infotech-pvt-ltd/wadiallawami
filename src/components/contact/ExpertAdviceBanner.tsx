import Image from "next/image";
import { ArrowRight, Phone, MessageCircle, Sparkles, CheckCircle2 } from "lucide-react";
import { siteContact } from "@/lib/siteContact";

export default function ExpertAdviceBanner() {
  return (
    <section className="relative overflow-hidden bg-forest-950 py-16 md:py-20">
      {/* Real Greenhouse Background */}
      <div className="absolute inset-0">
        <Image
          src="/images/nursery_greenhouse.webp"
          alt="Wadi Al Lawami cultivation greenhouse in Oman"
          fill
          sizes="100vw"
          className="object-cover object-center transform scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-950/95 via-forest-950/85 to-forest-950/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-transparent to-black/40" />
      </div>

      <div className="container-page relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          
          {/* Left copy */}
          <div className="max-w-2xl reveal-on-scroll">
            <div className="inline-flex items-center gap-2 rounded-full bg-forest-800/80 px-3.5 py-1.5 backdrop-blur-md border border-white/20 mb-3 shadow-md">
              <Sparkles className="h-3.5 w-3.5 text-emerald-300" />
              <span className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-cream-100">
                Horticultural Agronomist Advisory
              </span>
            </div>

            <h2 className="font-display text-[30px] font-medium leading-tight text-white sm:text-[36px] drop-shadow-md">
              Unsure Which Plants Suit Your Site?
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-cream-100/90 drop-shadow">
              Oman&apos;s heat, salinity, and wind conditions vary widely. Our senior horticulturists offer complimentary guidance to match species, soil media, and drip irrigation specs perfectly to your garden or development.
            </p>

            {/* Checkpoints */}
            <div className="mt-5 flex flex-wrap gap-4 text-xs font-semibold text-cream-200">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Soil &amp; Water Salinity Matching
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Drought &amp; Coastal Wind Hardy Species
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Acclimatized Nursery Stock
              </span>
            </div>
          </div>

          {/* Right Action Buttons */}
          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0 reveal-on-scroll delay-100">
            <a
              href={siteContact.whatsappSalesHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-500 px-7 py-3.5 text-[13.5px] font-bold text-forest-950 shadow-lg transition-all hover:bg-emerald-400 hover:scale-[1.02] active:scale-95"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp Plant Specialist</span>
            </a>

            <a
              href={`tel:${siteContact.phoneMain.replace(/\s+/g, "")}`}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white/15 px-7 py-3.5 text-[13.5px] font-semibold text-white backdrop-blur-md border border-white/25 transition-all hover:bg-white/25"
            >
              <Phone className="h-4 w-4 text-emerald-300" />
              <span>Call Office: {siteContact.phoneMain}</span>
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}

