import Image from "next/image";
import {
  MapPin,
  Clock,
  Building2,
  MessageCircle,
  Phone,
  Navigation,
  ShieldCheck,
  Check,
} from "lucide-react";

const locations = [
  {
    label: "AGROSERVICE AND RETAIL CENTRE",
    name: "Seeb - Agroservice and Retail Centre",
    city: "Seeb, Muscat Governorate",
    address: "P.O. Box 1357, Postal Code 121, Al Wadi Al Lawami, Seeb, Sultanate of Oman",
    hours: "Monday to Sunday: 7:00 AM to 9:00 PM",
    phone: "+968 99330117",
    phoneHref: "tel:+96899330117",
    whatsappHref: "https://wa.me/96899330117",
    mapHref: "https://maps.app.goo.gl/LgEYmCJgcrUfjN866",
    image: "/images/location_seeb_clean.jpg",
    features: [
      "Plants and indoor houseplants",
      "Vegetable, flower and grass seeds",
      "Pots and planters",
      "Peat and potting substrates",
      "Fertilisers, pesticides and garden tools",
    ],
  },
  {
    label: "RETAIL GARDEN CENTRE",
    name: "Mabelah - Retail Garden Centre",
    city: "Mabelah, Muscat Governorate",
    address: "Mabelah, Muscat Governorate, Sultanate of Oman (add the street or landmark when you have it)",
    hours: "Monday to Sunday: 7:00 AM to 9:00 PM",
    phone: "+968 99363445",
    phoneHref: "tel:+96899363445",
    whatsappHref: "https://wa.me/96899363445",
    mapHref: "https://maps.app.goo.gl/5y2q8JQxPpsqmyF1A?g_st=ac",
    image: "/images/location_mabelah_clean.jpg",
    features: [
      "Indoor and flowering plants",
      "Pots and planters",
      "Seeds and potting mix",
      "Garden tools and plant care",
      "Advice from our garden team",
    ],
  },
];

export default function OurLocations() {
  return (
    <section id="locations" className="bg-cream-200/50 py-16 md:py-24">
      <div className="container-page">
        <div className="max-w-2xl reveal-on-scroll">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-forest-100/80 px-3.5 py-1 text-[11.5px] font-bold uppercase tracking-[0.16em] text-forest-800">
            Physical Facilities
          </span>
          <h2 className="mt-3 font-display text-3xl font-medium text-forest-950 md:text-[38px]">
            Visit Our Nurseries in Oman
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-forest-900/70">
            Step inside our shaded houses and retail grounds. Walk through thousands of climate-acclimatized plants, inspect soil media batches, and select mature specimen palms and garden supplies in person.
          </p>
        </div>

        {/* Two Main Cards: Seeb and Mabelah */}
        <div className="mt-12 grid gap-8 lg:grid-cols-2 reveal-on-scroll delay-100">
          {locations.map((loc) => (
            <div
              key={loc.name}
              className="group flex flex-col overflow-hidden rounded-3xl bg-white border border-forest-900/10 shadow-md transition-all duration-300 hover:shadow-2xl hover:border-forest-700/30"
            >
              {/* Facility Image with Overlay */}
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-forest-950">
                <Image
                  src={loc.image}
                  alt={loc.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/85 via-forest-950/30 to-transparent" />

                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-forest-900/90 px-3.5 py-1 text-[11.5px] font-semibold text-emerald-300 backdrop-blur-md border border-white/20 shadow-md">
                    <MapPin className="h-3.5 w-3.5 text-emerald-300" />
                    {loc.city}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-bold text-forest-950 backdrop-blur-sm shadow-sm">
                    <ShieldCheck className="h-3.5 w-3.5 text-forest-700" />
                    Acclimatized
                  </span>
                </div>

                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-cream-200/90">
                    {loc.label}
                  </p>
                  <h3 className="mt-0.5 text-xl sm:text-2xl font-bold text-white drop-shadow-md">
                    {loc.name}
                  </h3>
                </div>
              </div>

              {/* Facility Specs & Contact */}
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div className="space-y-4">
                  {/* Five Features Ticks */}
                  <div className="space-y-2 pb-2">
                    {loc.features.map((feat) => (
                      <div
                        key={feat}
                        className="flex items-start gap-2.5 text-[13px] leading-snug text-forest-900/80"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" strokeWidth={2.5} />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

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

                {/* Interactive Action Buttons */}
                <div className="mt-6 flex flex-wrap items-center gap-2.5 pt-4 border-t border-forest-900/10">
                  <a
                    href={loc.phoneHref}
                    className="inline-flex items-center gap-1.5 rounded-full bg-forest-700 px-4 py-2.5 text-[12.5px] font-semibold text-white shadow-sm transition-all hover:bg-forest-800 hover:scale-[1.02] active:scale-95"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    {loc.phone}
                  </a>
                  <a
                    href={loc.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-forest-900/20 bg-forest-50 px-4 py-2.5 text-[12.5px] font-semibold text-forest-900 transition-colors hover:bg-forest-100"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-forest-700" />
                    WhatsApp
                  </a>
                  <a
                    href={loc.mapHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-forest-900/20 px-3.5 py-2.5 text-[12.5px] font-medium text-forest-900/80 transition-colors hover:bg-forest-900/5"
                  >
                    <Navigation className="h-3.5 w-3.5 text-forest-700" />
                    Open Maps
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
