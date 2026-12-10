import Image from "next/image";
import { Phone, MessageCircle, Mail, MapPin, Sparkles } from "lucide-react";
import Breadcrumb from "../Breadcrumb";
import { siteContact } from "@/lib/siteContact";

const quickFacts = [
  {
    label: "Call Us Directly",
    sub: siteContact.phoneMain,
    href: `tel:${siteContact.phoneMain.replace(/\s+/g, "")}`,
    icon: Phone,
  },
  {
    label: "WhatsApp Support",
    sub: "Instant Availability Check",
    href: siteContact.whatsappSalesHref,
    icon: MessageCircle,
  },
  {
    label: "Email Enquiries",
    sub: siteContact.email,
    href: `mailto:${siteContact.email}`,
    icon: Mail,
  },
  {
    label: "Visit Our Facilities",
    sub: "Seeb & Muscat Nurseries",
    href: "#locations",
    icon: MapPin,
  },
];

export default function ContactHero() {
  return (
    <section className="relative overflow-hidden bg-forest-950">
      {/* Real Botanical Backdrop */}
      <div className="absolute inset-0">
        <Image
          src="/images/location_seeb_clean.jpg"
          alt="Wadi Al Lawami nursery and retail showroom in Seeb, Oman"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center transform scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-950/95 via-forest-950/80 to-forest-950/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-transparent to-black/30" />
      </div>

      <div className="container-page relative z-10 flex min-h-[480px] flex-col justify-between pt-24 pb-8 sm:pt-28 md:min-h-[520px] md:pt-32 md:pb-10">
        <Breadcrumb
          tone="light"
          items={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
        />

        <div className="max-w-2xl reveal-on-scroll">
          <div className="inline-flex items-center gap-2 rounded-full bg-forest-800/80 px-3.5 py-1.5 backdrop-blur-md border border-white/20 mb-3 shadow-md">
            <Sparkles className="h-3.5 w-3.5 text-emerald-300" />
            <span className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-cream-100">
              Get in Touch · Seeb, Muscat, Oman
            </span>
          </div>

          <h1 className="font-display text-[38px] font-medium leading-[1.05] text-white sm:text-[46px] md:text-5xl drop-shadow-md">
            Connect With Our Team
          </h1>
          <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-cream-100/90 drop-shadow">
            Whether you&apos;re selecting specimen palms for your villa, sourcing commercial container media, or visiting our production facilities, we are here to help you grow.
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-6 md:mt-0 md:flex-row md:items-end md:justify-between reveal-on-scroll delay-100">
          <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:gap-4 rounded-2xl bg-forest-950/70 p-3.5 backdrop-blur-md border border-white/15 shadow-xl">
            {quickFacts.map(({ label, sub, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                className="flex items-start gap-2.5 p-1.5 rounded-xl transition-all duration-200 hover:bg-white/10 group"
              >
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-white/10 text-emerald-300 transition-colors group-hover:bg-emerald-500 group-hover:text-forest-950">
                  <Icon className="h-4 w-4" strokeWidth={1.75} />
                </span>
                <div>
                  <span className="block text-[12.5px] font-semibold text-white group-hover:text-emerald-300 transition-colors">
                    {label}
                  </span>
                  <span className="block text-[11px] text-cream-200/70">{sub}</span>
                </div>
              </a>
            ))}
          </div>

          <p className="script-text self-start text-xl leading-tight text-cream-100 drop-shadow-md md:self-end md:text-2xl">
            Let&apos;s Grow a
            <br />
            Greener Oman
            <br />
            Together
          </p>
        </div>
      </div>
    </section>
  );
}
