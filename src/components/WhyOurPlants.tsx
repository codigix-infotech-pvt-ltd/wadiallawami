import Link from "next/link";
import { ArrowRight, ShieldCheck, MessagesSquare, Building2 } from "lucide-react";

const points = [
  {
    title: "Grown for This Climate",
    desc: "Every plant we stock has already proven it can handle Omani heat, sun and water conditions, we don't sell what we haven't tested here ourselves.",
    icon: ShieldCheck,
  },
  {
    title: "A Team That Knows Plants, Not Just Prices",
    desc: "Ask before you buy. Our team can tell you what will actually work for your space, not just what's in stock.",
    icon: MessagesSquare,
  },
  {
    title: "Built on a Real Nursery, Not a Warehouse",
    desc: "What you see on this site is grown and held on our own site in Oman, come and see it before you commit.",
    icon: Building2,
  },
];

export default function WhyOurPlants() {
  return (
    <section className="bg-cream-100 py-20 md:py-24">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-medium text-forest-950 md:text-[38px]">
            The Part a Garden Centre Can&apos;t Do Online.
          </h2>
        </div>

        <div className="mx-auto mt-14 grid max-w-4xl gap-10 sm:grid-cols-3">
          {points.map((p) => (
            <div key={p.title} className="flex flex-col items-center text-center">
              <span className="grid h-14 w-14 place-items-center rounded-full ring-1 ring-forest-700/25">
                <p.icon className="h-6 w-6 text-forest-700" strokeWidth={1.5} />
              </span>
              <h3 className="mt-4 text-[14.5px] font-semibold text-forest-950">
                {p.title}
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-forest-900/60">
                {p.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-forest-700 px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-forest-800"
          >
            Visit Wadi Al Lawami
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
