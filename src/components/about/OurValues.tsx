import { Leaf, Users, ShieldCheck, Recycle, HeartHandshake, Sparkles } from "lucide-react";

const values = [
  {
    title: "Quality Plants",
    desc: "Healthy, well-cared-for plants suited to Oman's climate.",
    icon: Leaf,
  },
  {
    title: "Customer Focus",
    desc: "Practical guidance and personalised support.",
    icon: Users,
  },
  {
    title: "Reliability",
    desc: "Consistent supply and trusted service.",
    icon: ShieldCheck,
  },
  {
    title: "Sustainability",
    desc: "Promoting greener spaces for a healthier tomorrow.",
    icon: Recycle,
  },
  {
    title: "Community",
    desc: "Supporting a greener, more beautiful Oman together.",
    icon: HeartHandshake,
  },
];

export default function OurValues() {
  return (
    <section className="bg-cream-100 py-20 md:py-26 border-b border-forest-900/5">
      <div className="container-page">
        <div className="text-center max-w-2xl mx-auto reveal-on-scroll">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-forest-800/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.16em] text-forest-700 mb-3">
            <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
            Our Principles
          </div>
          <h2 className="font-display text-3xl font-medium text-forest-950 md:text-[38px]">
            What We Stand For
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-forest-900/70">
            The foundational standards that guide our nursery propagation, commercial supply, and customer partnerships.
          </p>
        </div>

        <div className="mt-14 flex overflow-x-auto snap-x snap-mandatory scrollbar-none gap-4 pb-4 sm:grid sm:overflow-visible sm:snap-none sm:gap-5 sm:grid-cols-2 lg:grid-cols-5 sm:pb-0 reveal-on-scroll delay-100">
          {values.map((v) => {
            const Icon = v.icon;
            return (
              <div
                key={v.title}
                className="group flex flex-col items-center text-center rounded-2xl bg-white p-6 border border-forest-900/10 shadow-xs transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:border-forest-700/30 min-w-[70vw] snap-center shrink-0 sm:min-w-0 sm:w-auto"
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-cream-200/80 text-forest-800 shadow-inner group-hover:bg-forest-800 group-hover:text-emerald-300 transition-colors duration-300">
                  <Icon className="h-6 w-6" strokeWidth={1.75} />
                </span>
                <h3 className="mt-4 text-[15px] font-bold text-forest-950 group-hover:text-forest-700 transition-colors">
                  {v.title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-forest-900/70">
                  {v.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

