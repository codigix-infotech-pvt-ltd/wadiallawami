"use client";

import { ArrowRight, Check, Sparkles } from "lucide-react";

const tiers = [
  {
    name: "Standard",
    qualifying: "Up to OMR 3,000",
    discount: "Wholesale list pricing",
    delivery: "Standard scheduled delivery",
    support: "WhatsApp & phone project support",
    priority: "Standard allocation",
  },
  {
    name: "Silver",
    qualifying: "OMR 3,000 – 10,000",
    discount: "5% off growing media & specimen plants",
    delivery: "Priority delivery slot",
    support: "Named sales contact",
    priority: "Priority allocation",
  },
  {
    name: "Gold",
    qualifying: "OMR 10,000 – 30,000",
    discount: "8% off full range",
    delivery: "Priority + flexible scheduling",
    support: "Dedicated account manager",
    priority: "First-call stock reservation",
    featured: true,
  },
  {
    name: "Platinum / Annual Partner",
    qualifying: "OMR 30,000+ or annual agreement",
    discount: "12%+, negotiated",
    delivery: "Priority fleet dispatch",
    support: "Dedicated account manager, quarterly review",
    priority: "First call on new stock & specimen palms",
  },
];

export default function VolumeSupplyTiers() {
  const handleSelectTier = (tierName: string) => {
    window.location.hash = "quote";
    const detailsEl = document.getElementById("project-details-input") as HTMLTextAreaElement | null;
    if (detailsEl) {
      if (!detailsEl.value.includes(`Volume Supply Tier: ${tierName}`)) {
        detailsEl.value = `[Volume Supply Tier: ${tierName}]\n` + detailsEl.value;
      }
      detailsEl.focus();
    }
  };

  return (
    <section className="bg-cream-100 py-20 md:py-24">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center reveal-on-scroll">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-forest-800/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.16em] text-forest-700 mb-2.5">
            <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
            Volume Supply Tiers
          </div>
          <h2 className="font-display text-3xl font-medium text-forest-950 md:text-[38px]">
            The More You Build, The More We Back You.
          </h2>
          <p className="mt-3 text-[14.5px] leading-relaxed text-forest-900/70">
            Our project pricing scales with your project. Every tier includes dedicated WhatsApp and phone project support, the difference is how much further your budget goes and how fast we move for you.
          </p>
        </div>

        <div className="mt-12 -mx-5 overflow-x-auto snap-x snap-mandatory scrollbar-none px-5 pb-4 md:mx-auto md:overflow-visible md:snap-none md:px-0 md:pb-0 reveal-on-scroll delay-100">
          <div className="flex gap-4 md:grid md:grid-cols-4">
            {tiers.map((tier) => (
              <div
                key={tier.name}
                className={`flex flex-col justify-between rounded-2xl p-5 ring-1 min-w-[85vw] sm:min-w-[340px] md:min-w-0 snap-center shrink-0 ${
                  tier.featured
                    ? "bg-forest-800 text-white ring-forest-800 shadow-xl"
                    : "bg-white text-forest-900 ring-forest-900/10 shadow-sm"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-lg font-bold">{tier.name}</h3>
                    {tier.featured && (
                      <span className="rounded-full bg-emerald-400/20 px-2 py-0.5 text-[10px] font-bold text-emerald-300 border border-emerald-300/30">
                        Popular
                      </span>
                    )}
                  </div>
                  <dl className="mt-4 space-y-3 text-[12px] leading-snug">
                    <Row label="Qualifying Order Value" value={tier.qualifying} featured={tier.featured} />
                    <Row label="Discount" value={tier.discount} featured={tier.featured} />
                    <Row label="Delivery" value={tier.delivery} featured={tier.featured} />
                    <Row label="Account Support" value={tier.support} featured={tier.featured} />
                    <Row label="Stock Priority" value={tier.priority} featured={tier.featured} />
                  </dl>
                </div>

                <div className="mt-6 pt-4 border-t border-forest-900/10">
                  <a
                    href="#quote"
                    onClick={() => handleSelectTier(tier.name)}
                    className={`inline-flex w-full items-center justify-center gap-1.5 rounded-xl py-2 px-3 text-xs font-bold transition-all duration-200 ${
                      tier.featured
                        ? "bg-emerald-500 text-forest-950 hover:bg-emerald-400 shadow-md"
                        : "bg-forest-800 text-white hover:bg-forest-700"
                    }`}
                  >
                    <span>Select {tier.name}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex justify-center reveal-on-scroll delay-200">
          <a
            href="#quote"
            className="inline-flex items-center gap-2 rounded-full bg-forest-700 px-7 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-forest-800 hover:scale-[1.02] active:scale-95"
          >
            Discuss Your Tier
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

function Row({
  label,
  value,
  featured,
}: {
  label: string;
  value: string;
  featured?: boolean;
}) {
  return (
    <div>
      <dt
        className={`text-[10px] font-bold uppercase tracking-wider ${
          featured ? "text-cream-200/70" : "text-forest-900/50"
        }`}
      >
        {label}
      </dt>
      <dd className={`mt-1 flex items-start gap-1.5 ${featured ? "text-cream-100" : "text-forest-950 font-medium"}`}>
        <Check className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${featured ? "text-emerald-300" : "text-forest-600"}`} strokeWidth={2.5} />
        <span>{value}</span>
      </dd>
    </div>
  );
}
