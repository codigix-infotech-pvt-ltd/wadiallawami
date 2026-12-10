import Link from "next/link";
import Image from "next/image";
import { MessageCircle, ArrowRight } from "lucide-react";
import Breadcrumb from "./Breadcrumb";

export default function NurseryHero() {
  return (
    <section className="relative overflow-hidden bg-forest-950">
      {/* Real Greenhouse Photography Backdrop */}
      <div className="absolute inset-0">
        <Image
          src="/images/nursery_greenhouse.webp"
          alt="Wadi Al Lawami plant nursery, Oman, palms and potted plants"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center transform scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-950/95 via-forest-950/80 to-forest-950/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-transparent to-black/20" />
      </div>

      <div className="container-page relative flex min-h-[520px] flex-col justify-between pt-24 pb-8 sm:pt-28 md:min-h-[580px] md:pt-32 md:pb-12">
        <Breadcrumb
          tone="light"
          items={[{ label: "Home", href: "/" }, { label: "Nursery" }]}
        />

        <div className="max-w-2xl reveal-on-scroll">
          <div className="inline-flex items-center gap-2 rounded-full bg-forest-800/60 px-3.5 py-1.5 backdrop-blur-md border border-white/15 mb-3">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-cream-100">
              WADI AL LAWAMI · NURSERY
            </p>
          </div>

          <h1 className="mt-2 font-display text-[36px] font-medium leading-[1.08] text-white sm:text-[44px] md:text-5xl drop-shadow-md tracking-tight">
            From Palms to Propagation Trays.
            <span className="block mt-1.5 text-2xl sm:text-3xl md:text-[34px] font-normal text-emerald-300">
              Grown, Not Just Stocked.
            </span>
          </h1>

          <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-cream-100/90 drop-shadow">
            Eight plant categories, all grown or hardened on our own site for
            Oman&apos;s climate. Stock changes with the seasons, so browse
            what&apos;s here and enquire, we&apos;ll confirm what&apos;s ready
            today.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#enquiry"
              className="inline-flex items-center gap-2 rounded-full bg-forest-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-forest-950/40 transition-all hover:bg-forest-500 hover:scale-[1.02] active:scale-95"
            >
              Request Availability
              <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2.5 rounded-full bg-white/15 backdrop-blur-md border border-white/35 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-white/25 hover:scale-[1.02] active:scale-95"
            >
              <MessageCircle className="h-4 w-4 text-emerald-300" />
              Contact Us
            </Link>
          </div>
        </div>

        <div className="flex justify-end reveal-on-scroll delay-100">
          <p className="script-text text-right text-2xl text-cream-100 drop-shadow-md">
            Healthy Plants
            <br />
            <span className="relative inline-block">
              Happier Oman
              <span className="absolute -bottom-1 left-0 h-px w-full bg-cream-100/50" />
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
