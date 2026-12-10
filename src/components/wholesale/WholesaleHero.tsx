import Link from "next/link";
import Image from "next/image";
import { ShieldCheck, Truck, FileCheck2, MessageCircle, ArrowRight, Sparkles } from "lucide-react";
import { siteContact } from "@/lib/siteContact";

const quickFacts = [
  { label: "Quality Plants for Oman's Climate", icon: ShieldCheck },
  { label: "Bulk Supply & On-Time Fleet Delivery", icon: Truck },
  { label: "Export Landscape & BOQ Support", icon: FileCheck2 },
];

export default function WholesaleHero() {
  return (
    <section className="relative overflow-hidden bg-forest-950">
      {/* High-Resolution Resort Project Backdrop */}
      <div className="absolute inset-0">
        <Image
          src="/images/project_luxury_resort.webp"
          alt="Completed landscape and resort project supply in Oman by Wadi Al Lawami"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center transform scale-105"
        />
        {/* Luminous multi-stage gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-forest-950/96 via-forest-950/85 to-forest-950/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-transparent to-black/30" />
      </div>

      <div className="container-page relative z-10 flex min-h-[520px] flex-col justify-between pt-24 pb-8 sm:pt-28 md:min-h-[580px] md:pt-32 md:pb-12">
        <div className="inline-flex items-center gap-2 rounded-full bg-forest-800/80 px-4 py-1.5 backdrop-blur-md border border-white/20 w-fit shadow-md">
          <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
          <span className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-cream-100">
            Landscape · Resorts · Masterplans · Infrastructure
          </span>
        </div>

        <div className="max-w-2xl reveal-on-scroll">
          <h1 className="font-display text-[38px] font-medium leading-[1.05] text-white sm:text-[46px] md:text-5xl drop-shadow-md">
            Wholesale &amp; Project Supply
          </h1>
          <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-cream-100/90 drop-shadow">
            Reliable plant, soil blend, and irrigation hardware supply for commercial contractors, hospitality developers, and municipal greening across the Sultanate of Oman.
          </p>

          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-3 rounded-2xl bg-forest-950/70 p-3.5 backdrop-blur-md border border-white/15 shadow-lg">
            {quickFacts.map(({ label, icon: Icon }) => (
              <li
                key={label}
                className="flex items-center gap-2 text-[12.5px] font-semibold text-cream-100/90"
              >
                <Icon className="h-4 w-4 shrink-0 text-emerald-300" strokeWidth={2} />
                <span>{label}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#quote"
              className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-7 py-3.5 text-sm font-bold text-forest-950 shadow-xl shadow-emerald-950/40 transition-all duration-200 hover:bg-emerald-400 hover:scale-[1.03] active:scale-95"
            >
              Send Project BOQ / Enquiry
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={siteContact.whatsappProjectsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-white/15 backdrop-blur-md border border-white/30 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-white/25 hover:border-white/50"
            >
              <MessageCircle className="h-4 w-4 text-emerald-300" />
              WhatsApp Projects Team
            </a>
          </div>
        </div>

        <div className="flex justify-end reveal-on-scroll delay-100">
          <p className="script-text text-right text-2xl leading-tight text-cream-100 drop-shadow-md">
            Bigger.
            <br />
            Greener.
            <br />
            Together.
          </p>
        </div>
      </div>
    </section>
  );
}
