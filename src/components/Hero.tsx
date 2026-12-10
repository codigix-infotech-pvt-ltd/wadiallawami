import Image from "next/image";
import { Sprout, ShoppingBasket, Droplets, Building2, MessageCircle } from "lucide-react";
import { siteContact } from "@/lib/siteContact";

const quickLinks = [
  { label: "Nursery", icon: Sprout },
  { label: "Garden Supplies", icon: ShoppingBasket },
  { label: "Irrigation", icon: Droplets },
  { label: "Project Supply", icon: Building2 },
];

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-forest-950">
      {/* Real Botanical Photography Background */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero_oman_garden.webp"
          alt="Majestic botanical nursery garden in Oman"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center transform scale-105 transition-transform duration-1000 ease-out"
        />
        {/* Layered Gradient Overlays for optimal typography readability and contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-forest-950/92 via-forest-950/65 to-forest-950/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-transparent to-black/20" />
      </div>

      <div className="container-page relative flex min-h-[580px] flex-col justify-between pt-24 pb-24 sm:pt-28 sm:pb-28 md:min-h-[660px] md:pt-32 md:pb-36 lg:min-h-[720px]">
        <div className="max-w-xl pt-2 md:pt-4 reveal-on-scroll">
          <div className="inline-flex items-center gap-2 rounded-full bg-forest-800/60 px-3.5 py-1.5 backdrop-blur-md border border-white/15">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-cream-100">
              Wadi Al Lawami · Since 1987
            </p>
          </div>

          <h1 className="mt-5 font-display text-[44px] font-medium leading-[1.04] text-white sm:text-5xl md:text-[60px] drop-shadow-md">
            Where Oman
            <br />
            Comes To Grow.
          </h1>
          <p className="mt-5 max-w-md text-[15.5px] leading-relaxed text-cream-100/90 drop-shadow">
            Plants, growing media, irrigation and everyday garden essentials,
            selected and hardened for the Sultanate&apos;s climate — not
            shipped in and hoped for.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#products"
              className="inline-flex items-center justify-center rounded-full bg-forest-600 px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-forest-950/40 transition-all hover:bg-forest-500 hover:scale-[1.02] active:scale-95"
            >
              Shop The Range
            </a>
            <a
              href={siteContact.whatsappHomeHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-white/15 backdrop-blur-md border border-white/35 px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition-all hover:bg-white/25 hover:border-white/60 hover:scale-[1.02] active:scale-95"
            >
              <MessageCircle className="h-4 w-4 text-emerald-300" />
              WhatsApp Our Team
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-6 md:mt-0 md:flex-row md:items-end md:justify-between reveal-on-scroll delay-200 mb-2">
          <ul className="flex flex-wrap gap-x-6 gap-y-3 rounded-2xl bg-forest-950/60 p-3 backdrop-blur-md border border-white/10">
            {quickLinks.map(({ label, icon: Icon }) => (
              <li
                key={label}
                className="flex items-center gap-2 text-[13px] font-medium text-cream-100/90"
              >
                <span className="grid h-6 w-6 place-items-center rounded-full bg-white/10 text-emerald-300">
                  <Icon className="h-3.5 w-3.5" strokeWidth={1.75} />
                </span>
                {label}
              </li>
            ))}
          </ul>
          <p className="script-text self-start text-3xl text-cream-100 drop-shadow-md md:self-end md:text-right">
            Greener
            <br />
            Happier Oman
          </p>
        </div>
      </div>
    </section>
  );
}
