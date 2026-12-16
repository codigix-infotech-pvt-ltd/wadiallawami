import Link from "next/link";
import Image from "next/image";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Building,
  TreePalm,
} from "lucide-react";
import { siteContact } from "@/lib/siteContact";

function Instagram(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function Facebook(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" {...props}>
      <path d="M14 9h2.5V6H14c-1.93 0-3.5 1.57-3.5 3.5V12H8v3h2.5v6h3v-6H16l.5-3h-3V9.75c0-.41.34-.75.75-.75Z" />
    </svg>
  );
}

function Linkedin(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function Youtube(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" {...props}>
      <rect x="2.5" y="6" width="19" height="12" rx="4" />
      <path d="M10.5 9.5v5l4.5-2.5-4.5-2.5Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

const defaultCategoryColumn = {
  title: "Products & Supplies",
  links: [
    { label: "Pots & Planters", href: "/products/pots-planters" },
    { label: "Seeds & Propagation", href: "/products/seeds-propagation" },
    { label: "Soil & Growing Media", href: "/products/soil-growing-media" },
    { label: "Watering & Irrigation", href: "/products/watering-irrigation" },
    { label: "Garden Care & Tools", href: "/products/garden-care-tools" },
  ],
};

const nurseryLinks = [
  { label: "Specimen Date Palms", href: "/nursery#categories" },
  { label: "Ornamental Plants", href: "/nursery#categories" },
  { label: "Indoor Foliage", href: "/nursery#categories" },
  { label: "Flowering Bougainvillea", href: "/nursery#categories" },
  { label: "Fruit & Citrus Trees", href: "/nursery#categories" },
  { label: "Why Our Plants Survive", href: "/nursery" },
];

const companyLinks = [
  { label: "About Our Heritage", href: "/about" },
  { label: "Wholesale & Project Supply", href: "/wholesale" },
  { label: "Commercial Landscape", href: "/wholesale#projects" },
  { label: "Visit Our Farm Sites", href: "/contact#locations" },
  { label: "Contact Us", href: "/contact" },
];

const socialLinks = [
  { label: "Instagram", icon: Instagram, href: siteContact.instagramHref || "https://instagram.com" },
  { label: "LinkedIn", icon: Linkedin, href: siteContact.linkedinHref || "https://www.linkedin.com/company/wadiallawami/" },
];

export default function Footer({
  categoryColumn = defaultCategoryColumn,
}: {
  categoryColumn?: { title: string; links: { label: string; href: string }[] };
}) {
  return (
    <footer className="relative overflow-hidden bg-forest-950 text-cream-200/80">
      {/* Background Ambient Glows */}
      <div className="absolute top-0 left-1/4 h-96 w-96 rounded-full bg-emerald-500/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-amber-500/5 blur-3xl pointer-events-none" />

      {/* Main Footer Content */}
      <div className="container-page py-14 md:py-18">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_repeat(3,1fr)] lg:gap-10">
          {/* Brand & Group Profile */}
          <div className="space-y-5">
            <Link href="/" className="flex items-center gap-3.5 group inline-block">
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full ring-2 ring-emerald-400/40 transition-transform duration-300 group-hover:scale-105 shadow-md">
                <Image
                  src="/wal-logo.webp"
                  alt="Wadi Al Lawami logo"
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
              <div>
                <span className="block font-display text-[17px] font-bold tracking-[0.04em] text-white">
                  WADI AL LAWAMI
                </span>
                <span className="block text-[11px] font-medium tracking-[0.14em] text-emerald-300 uppercase">
                  International LLC
                </span>
              </div>
            </Link>

            <p className="text-[13.5px] leading-relaxed text-cream-200/70 max-w-sm">
              Sultanate of Oman&apos;s trusted botanical nursery, mature specimen palm supplier, and full-spectrum horticultural provider since 1987.
            </p>

            {/* Quick Contact Badges */}
            <div className="space-y-2.5 pt-1 text-[13px] text-cream-200/80">
              <a
                href={`tel:${siteContact.phoneMain.replace(/\s+/g, "")}`}
                className="flex items-center gap-2.5 transition-colors hover:text-emerald-300"
              >
                <span className="grid h-7 w-7 place-items-center rounded-lg bg-white/10 text-emerald-400">
                  <Phone className="h-3.5 w-3.5" />
                </span>
                <span>{siteContact.phoneMain}</span>
              </a>

              <a
                href={`mailto:${siteContact.email}`}
                className="flex items-center gap-2.5 transition-colors hover:text-emerald-300"
              >
                <span className="grid h-7 w-7 place-items-center rounded-lg bg-white/10 text-emerald-400">
                  <Mail className="h-3.5 w-3.5" />
                </span>
                <span>{siteContact.email}</span>
              </a>

              {siteContact.emailSecondary && (
                <a
                  href={`mailto:${siteContact.emailSecondary}`}
                  className="flex items-center gap-2.5 transition-colors hover:text-emerald-300"
                >
                  <span className="grid h-7 w-7 place-items-center rounded-lg bg-white/10 text-emerald-400">
                    <Mail className="h-3.5 w-3.5" />
                  </span>
                  <span>{siteContact.emailSecondary}</span>
                </a>
              )}

              <a
                href="https://maps.app.goo.gl/sy5Ly2qyaj7nGw3a7"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 text-cream-200/60 transition-colors hover:text-emerald-300 group"
              >
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-white/10 text-emerald-400 group-hover:bg-emerald-500 group-hover:text-forest-950 transition-colors mt-0.5">
                  <MapPin className="h-3.5 w-3.5" />
                </span>
                <span className="text-[12px] leading-snug">
                  Albab street, opposite driving school, Wadi Al Lawami, Al Seeb
                </span>
              </a>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-2.5 pt-2">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grid h-9 w-9 place-items-center rounded-full bg-white/[0.07] text-cream-200/80 ring-1 ring-white/15 transition-all duration-200 hover:bg-emerald-500 hover:text-forest-950 hover:scale-110"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 1: Nursery & Flora */}
          <div>
            <div className="flex items-center gap-2 pb-1 border-b border-white/10">
              <TreePalm className="h-4 w-4 text-emerald-400" />
              <h4 className="font-display text-[15px] font-bold text-white tracking-wide">
                Nursery &amp; Flora
              </h4>
            </div>
            <ul className="mt-4 space-y-2.5">
              {nurseryLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[13px] text-cream-200/65 transition-all duration-150 hover:text-emerald-300 hover:translate-x-1 inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Products & Supplies */}
          <div>
            <div className="flex items-center gap-2 pb-1 border-b border-white/10">
              <Building className="h-4 w-4 text-emerald-400" />
              <h4 className="font-display text-[15px] font-bold text-white tracking-wide">
                {categoryColumn.title}
              </h4>
            </div>
            <ul className="mt-4 space-y-2.5">
              {categoryColumn.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[13px] text-cream-200/65 transition-all duration-150 hover:text-emerald-300 hover:translate-x-1 inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Locations & Working Hours */}
          <div className="space-y-5">
            <div>
              <div className="flex items-center gap-2 pb-1 border-b border-white/10">
                <Clock className="h-4 w-4 text-emerald-400" />
                <h4 className="font-display text-[15px] font-bold text-white tracking-wide">
                  Locations &amp; Hours
                </h4>
              </div>

              <div className="mt-4 space-y-3 text-[12.5px] text-cream-200/70">
                <a
                  href="https://maps.app.goo.gl/LgEYmCJgcrUfjN866"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-xl bg-white/[0.04] p-3 border border-white/10 transition-all duration-200 hover:bg-white/[0.08] hover:border-emerald-400/40 hover:scale-[1.01] group"
                >
                  <div className="flex items-center justify-between">
                    <p className="font-bold text-white text-xs group-hover:text-emerald-300 transition-colors">
                      Seeb - Agroservice and Retail Centre
                    </p>
                    <MapPin className="h-3.5 w-3.5 text-emerald-400 opacity-60 group-hover:opacity-100 transition-opacity shrink-0 ml-1.5" />
                  </div>
                  <p className="text-[11px] text-cream-200/70 mt-1 leading-snug">
                    P.O. Box 1357, PC 121, Al Wadi Al Lawami, Seeb, Sultanate of Oman
                  </p>
                </a>

                <a
                  href="https://maps.app.goo.gl/5y2q8JQxPpsqmyF1A?g_st=ac"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-xl bg-white/[0.04] p-3 border border-white/10 transition-all duration-200 hover:bg-white/[0.08] hover:border-emerald-400/40 hover:scale-[1.01] group"
                >
                  <div className="flex items-center justify-between">
                    <p className="font-bold text-white text-xs group-hover:text-emerald-300 transition-colors">
                      Mabelah - Retail Garden Centre
                    </p>
                    <MapPin className="h-3.5 w-3.5 text-emerald-400 opacity-60 group-hover:opacity-100 transition-opacity shrink-0 ml-1.5" />
                  </div>
                  <p className="text-[11px] text-cream-200/70 mt-1 leading-snug">
                    Mabelah, Muscat Governorate, Sultanate of Oman
                  </p>
                </a>

                <a
                  href="https://goo.gl/maps/bkHVrMDjBCNowcM18?g_st=ac"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-xl bg-white/[0.04] p-3 border border-white/10 transition-all duration-200 hover:bg-white/[0.08] hover:border-emerald-400/40 hover:scale-[1.01] group"
                >
                  <div className="flex items-center justify-between">
                    <p className="font-bold text-white text-xs group-hover:text-emerald-300 transition-colors">
                      Halban - Central Warehouse and Nursery
                    </p>
                    <MapPin className="h-3.5 w-3.5 text-emerald-400 opacity-60 group-hover:opacity-100 transition-opacity shrink-0 ml-1.5" />
                  </div>
                  <p className="text-[11px] text-cream-200/70 mt-1 leading-snug">
                    Halban, Muscat Governorate, Sultanate of Oman
                  </p>
                </a>

                <a
                  href="https://goo.gl/maps/Ur4wkW2xvedDUzQu6?g_st=ac"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-xl bg-white/[0.04] p-3 border border-white/10 transition-all duration-200 hover:bg-white/[0.08] hover:border-emerald-400/40 hover:scale-[1.01] group"
                >
                  <div className="flex items-center justify-between">
                    <p className="font-bold text-white text-xs group-hover:text-emerald-300 transition-colors">
                      Samail Industrial Area - Manufacturing and Processing Hub
                    </p>
                    <MapPin className="h-3.5 w-3.5 text-emerald-400 opacity-60 group-hover:opacity-100 transition-opacity shrink-0 ml-1.5" />
                  </div>
                  <p className="text-[11px] text-cream-200/70 mt-1 leading-snug">
                    Samail Industrial Area, Ad Dakhiliyah / Muscat Corridor
                  </p>
                </a>

                <p className="text-[12px] text-emerald-300 font-medium pt-1">
                  Monday to Sunday: 7:00 AM to 9:00 PM
                </p>
              </div>
            </div>

            {/* Sister Company International Hub */}
            <div className="rounded-xl bg-emerald-950/80 p-3 border border-emerald-400/30">
              <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                Global Operations
              </p>
              <p className="text-[12px] text-white font-medium mt-0.5">
                Ravenia International LLP
              </p>
              <p className="text-[10.5px] text-cream-200/60">India • Cross-Border Botanical Hub</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar & Legal Ribbon */}
      <div className="border-t border-white/10 bg-black/30">
        <div className="container-page flex flex-col gap-3 py-6 text-[12px] text-cream-200/50 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-4">
            <p>© {new Date().getFullYear()} Wadi Al Lawami International LLC.</p>
            <span className="hidden sm:inline text-white/20">|</span>
            <Link href="/terms-and-conditions" className="font-medium transition-colors hover:text-cream-100">
              Terms &amp; Conditions
            </Link>
            <span className="hidden sm:inline text-white/20">|</span>
            <Link href="/privacy-policy" className="font-medium transition-colors hover:text-cream-100">
              Privacy Policy
            </Link>
            <span className="hidden sm:inline text-white/20">|</span>
            <span className="text-emerald-400/80 font-medium">38+ Years Heritage in Oman (1987 – Present)</span>
          </div>

          <div className="flex items-center gap-6">
            <p className="script-text text-sm text-cream-100/75">
              Growing a Greener Oman, Together.
            </p>
          </div>
        </div>
        <div className="border-t border-white/5">
          <p className="container-page py-3 text-center text-[12px] text-cream-200/50">
            Designed &amp; Developed by{" "}
            <a
              href="https://codigixinfotech.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-emerald-400/80 transition-colors hover:text-emerald-300"
            >
              codigix Infotech Pvt. Ltd.
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
