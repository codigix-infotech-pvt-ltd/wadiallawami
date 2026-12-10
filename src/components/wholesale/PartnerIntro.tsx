import { Sprout, Landmark, Truck, Headset, Sparkles } from "lucide-react";

const stats = [
  {
    label: "30+ Years of Experience",
    desc: "Rooted in farming since 1987, trading as Wadi Al Lawami since 2012.",
    icon: Sprout,
  },
  {
    label: "Trusted by Government & Business",
    desc: "A long-standing supplier to the Royal Oman Police, government ministries and the Diwan of Royal Court, alongside Oman's leading landscaping companies.",
    icon: Landmark,
  },
  {
    label: "Bulk Supply Capabilities",
    desc: "Container-scale growing media, specimen plants and hardware, not just retail quantities.",
    icon: Truck,
  },
  {
    label: "Expert Advice & Site Support",
    desc: "Our team advises on species selection and site conditions before a single plant ships.",
    icon: Headset,
  },
];

export default function PartnerIntro() {
  return (
    <section className="bg-cream-100 py-16 md:py-20">
      <div className="container-page">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-forest-800/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.16em] text-forest-700 mb-2.5">
          <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
          For a Greener Oman
        </div>
        <h2 className="mt-2 max-w-2xl font-display text-[28px] font-medium leading-tight text-forest-950 md:text-[34px]">
          Your Partner in Growing Better Spaces
        </h2>
        <p className="mt-3 max-w-2xl text-[14.5px] leading-relaxed text-forest-900/70">
          From public landscapes to private developments, hospitality resorts to commercial groundworks, Wadi Al Lawami supplies plants, growing media and horticultural hardware at scale, trusted by government institutions and leading landscaping companies alike.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-2.5 rounded-2xl bg-white p-5 border border-forest-900/10 shadow-xs transition hover:shadow-md">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-cream-200/80 text-forest-800 shadow-xs">
                <stat.icon className="h-5 w-5 text-forest-700" strokeWidth={1.75} />
              </span>
              <h3 className="text-[14px] font-bold text-forest-950">
                {stat.label}
              </h3>
              <p className="text-[12.5px] leading-relaxed text-forest-900/65">
                {stat.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
