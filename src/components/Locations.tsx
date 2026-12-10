import Image from "next/image";
import {
  MapPin,
  Clock,
  Building2,
  Phone,
  MessageCircle,
  Navigation,
  ShieldCheck,
  Check,
} from "lucide-react";

export const locationCards = [
  {
    label: "AGROSERVICE AND RETAIL CENTRE",
    title: "Seeb - Agroservice and Retail Centre",
    cityTag: "Seeb, Muscat Governorate",
    image: "/images/location_seeb_clean.jpg",
    ticks: [
      "Plants and indoor houseplants",
      "Vegetable, flower and grass seeds",
      "Pots and planters",
      "Peat and potting substrates",
      "Fertilisers, pesticides and garden tools",
    ],
    address: "P.O. Box 1357, Postal Code 121, Al Wadi Al Lawami, Seeb, Sultanate of Oman",
    hours: "Monday to Sunday: 7:00 AM to 9:00 PM",
    phone: "+968 99330117",
    phoneLink: "tel:+96899330117",
    whatsappLink: "https://wa.me/96899330117",
    mapLink: "https://maps.app.goo.gl/LgEYmCJgcrUfjN866",
  },
  {
    label: "RETAIL GARDEN CENTRE",
    title: "Mabelah - Retail Garden Centre",
    cityTag: "Mabelah, Muscat Governorate",
    image: "/images/location_mabelah_clean.jpg",
    ticks: [
      "Indoor and flowering plants",
      "Pots and planters",
      "Seeds and potting mix",
      "Garden tools and plant care",
      "Advice from our garden team",
    ],
    address: "Mabelah, Muscat Governorate, Sultanate of Oman (add the street or landmark when you have it)",
    hours: "Monday to Sunday: 7:00 AM to 9:00 PM",
    phone: "+968 99363445",
    phoneLink: "tel:+96899363445",
    whatsappLink: "https://wa.me/96899363445",
    mapLink: "https://maps.app.goo.gl/5y2q8JQxPpsqmyF1A?g_st=ac",
  },
];

export default function Locations() {
  return (
    <section id="visit" className="bg-cream-100 py-20 md:py-24">
      <div className="container-page">
        {/* Section Heading */}
        <div className="max-w-2xl reveal-on-scroll">
          <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-forest-600">
            Visit Wadi Al Lawami
          </p>
          <h2 className="mt-3 font-display text-3xl font-medium text-forest-950 md:text-[38px]">
            Come See It for Yourself.
          </h2>
          <p className="mt-3 text-[14.5px] leading-relaxed text-forest-900/65">
            Photos only tell you so much. Visit Wadi Al Lawami, or message our
            sales team first to check availability before you make the trip.
          </p>
        </div>

        {/* The Two Big Location Cards (Seeb and Mabelah) */}
        <div className="mt-12 grid gap-8 lg:grid-cols-2 reveal-on-scroll delay-100">
          {locationCards.map((loc) => (
            <div
              key={loc.title}
              className="group flex flex-col overflow-hidden rounded-3xl bg-white border border-forest-900/10 shadow-md transition-all duration-300 hover:shadow-2xl hover:border-forest-700/30"
            >
              {/* Photo Header */}
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-forest-950">
                <Image
                  src={loc.image}
                  alt={loc.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-forest-950/30 to-transparent" />

                {/* Top Badge: Tag on Photo */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-forest-900/90 px-3.5 py-1 text-[11.5px] font-semibold text-emerald-300 backdrop-blur-md border border-white/20 shadow-md">
                    <MapPin className="h-3.5 w-3.5 text-emerald-300" />
                    {loc.cityTag}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] font-bold text-forest-950 backdrop-blur-sm shadow-sm">
                    <ShieldCheck className="h-3.5 w-3.5 text-forest-700" />
                    Acclimatized
                  </span>
                </div>

                {/* Bottom Overlay: Small Label + Title */}
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-cream-200/90">
                    {loc.label}
                  </p>
                  <h3 className="mt-0.5 text-xl sm:text-2xl font-bold text-white drop-shadow-md">
                    {loc.title}
                  </h3>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div className="space-y-4">
                  {/* Five Ticks */}
                  <div className="space-y-2 pb-2">
                    {loc.ticks.map((tick) => (
                      <div
                        key={tick}
                        className="flex items-start gap-2.5 text-[13px] leading-snug text-forest-900/80"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" strokeWidth={2.5} />
                        <span>{tick}</span>
                      </div>
                    ))}
                  </div>

                  {/* Address & Hours */}
                  <div className="grid gap-3 pt-3 border-t border-forest-900/10 text-[13px] text-forest-900/75">
                    <div className="flex items-start gap-2.5">
                      <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-forest-700" />
                      <span>{loc.address}</span>
                    </div>
                    <div className="flex items-start gap-2.5 font-medium text-forest-900">
                      <Clock className="mt-0.5 h-4 w-4 shrink-0 text-forest-700" />
                      <span>{loc.hours}</span>
                    </div>
                  </div>
                </div>

                {/* Phone & WhatsApp Action Buttons */}
                <div className="mt-6 flex flex-wrap items-center gap-2.5 pt-4 border-t border-forest-900/10">
                  <a
                    href={loc.phoneLink}
                    className="inline-flex items-center gap-1.5 rounded-full bg-forest-700 px-4 py-2.5 text-[12.5px] font-semibold text-white shadow-sm transition-all hover:bg-forest-800 hover:scale-[1.02] active:scale-95"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    {loc.phone}
                  </a>
                  <a
                    href={loc.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-forest-900/20 bg-forest-50 px-4 py-2.5 text-[12.5px] font-semibold text-forest-900 transition-colors hover:bg-forest-100"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-forest-700" />
                    WhatsApp
                  </a>
                  <a
                    href={loc.mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-forest-900/20 px-3.5 py-2.5 text-[12.5px] font-medium text-forest-900/80 transition-colors hover:bg-forest-900/5"
                  >
                    <Navigation className="h-3.5 w-3.5 text-forest-700" />
                    Directions
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
