import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles } from "lucide-react";
import Breadcrumb from "../Breadcrumb";

export default function AboutHero() {
  return (
    <section className="relative overflow-hidden bg-forest-950">
      {/* High-Resolution Heritage Nursery Backdrop */}
      <div className="absolute inset-0">
        <Image
          src="/images/nursery_conditioning_clean.jpg"
          alt="Wadi Al Lawami agricultural roots and nursery heritage in Oman"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center transform scale-105"
        />
        {/* Multi-stage luminous gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-forest-950/96 via-forest-950/85 to-forest-950/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-transparent to-black/30" />
      </div>

      <div className="container-page relative z-10 flex min-h-[480px] flex-col justify-between pt-24 pb-8 sm:pt-28 md:min-h-[540px] md:pt-32 md:pb-10">
        <Breadcrumb
          tone="light"
          items={[{ label: "Home", href: "/" }, { label: "About Us" }]}
        />

        <div className="max-w-3xl reveal-on-scroll">
          <div className="inline-flex items-center gap-2 rounded-full bg-forest-800/80 px-3.5 py-1.5 backdrop-blur-md border border-white/20 mb-3 shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-amber-300" />
            <span className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-cream-100">
              Our Story
            </span>
          </div>

          <h1 className="font-display text-[38px] font-medium leading-[1.08] text-white sm:text-[46px] md:text-5xl drop-shadow-md">
            Rooted in Oman. Growing for a Greener Tomorrow.
          </h1>
          <p className="mt-4 max-w-2xl text-[15.5px] leading-relaxed text-cream-100/90 drop-shadow">
            Wadi Al Lawami has been a trusted name in plants, nursery and garden supplies in Oman for over three decades, helping individuals, landscapers and businesses across the Sultanate create greener, healthier and more beautiful spaces.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              href="/nursery"
              className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-7 py-3.5 text-sm font-bold text-forest-950 shadow-xl shadow-emerald-950/40 transition-all duration-200 hover:bg-emerald-400 hover:scale-[1.03] active:scale-95"
            >
              Explore Our Nursery
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="flex justify-end reveal-on-scroll delay-100">
          <p className="script-text text-right text-2xl leading-tight text-cream-100 drop-shadow-md">
            Plants.
            <br />
            People.
            <br />
            <span className="relative inline-block">
              A Greener Oman.
              <span className="absolute -bottom-1 left-0 h-px w-full bg-cream-100/50" />
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}

