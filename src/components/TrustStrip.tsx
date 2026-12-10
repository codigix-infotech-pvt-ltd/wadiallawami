import { Leaf, Sprout, Users, ShieldCheck } from "lucide-react";

const items = [
  {
    title: "Grown for Oman's Climate",
    desc: "Plants acclimatised on our own site for stronger growth.",
    icon: Leaf,
  },
  {
    title: "Seasonal Availability",
    desc: "Stock changes with the seasons. Enquire for current availability.",
    icon: Sprout,
  },
  {
    title: "Expert Guidance",
    desc: "Our team can help you choose the right plants for your space.",
    icon: Users,
  },
  {
    title: "Trusted Since 1987",
    desc: "Decades of nursery experience in Oman.",
    icon: ShieldCheck,
  },
];

export default function TrustStrip() {
  return (
    <section className="border-b border-forest-900/10 bg-cream-200/70">
      <div className="container-page grid gap-8 py-10 sm:grid-cols-2 sm:gap-6 md:py-12 lg:grid-cols-4 lg:divide-x lg:divide-forest-900/10">
        {items.map((item) => (
          <div
            key={item.title}
            className="flex flex-col items-center gap-2.5 text-center lg:px-6 first:lg:pl-0 last:lg:pr-0"
          >
            <item.icon className="h-5 w-5 text-forest-700" strokeWidth={1.5} />
            <h3 className="text-[13.5px] font-semibold text-forest-950">
              {item.title}
            </h3>
            <p className="text-[12px] leading-relaxed text-forest-900/60">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
