import { Fragment } from "react";
import { MessageSquare, FileText, ClipboardCheck, Truck, HeartHandshake, ArrowRight, Sparkles } from "lucide-react";

const steps = [
  { title: "1. Enquiry", desc: "Tell us your project scope, BOQ, timeline and site location.", icon: MessageSquare },
  { title: "2. Consultation", desc: "Our team reviews requirements and confirms species, quantities and availability.", icon: FileText },
  { title: "3. Quotation", desc: "A detailed, itemised quote and delivery timeline, matched to your project schedule.", icon: ClipboardCheck },
  { title: "4. Supply", desc: "Plants and products prepared, palletised and dispatched to site.", icon: Truck },
  { title: "5. Ongoing Support", desc: "Replacement planting, maintenance supply and advice for the life of the project.", icon: HeartHandshake },
];

export default function HowWeWork() {
  return (
    <section className="bg-cream-100 py-20 md:py-24">
      <div className="container-page">
        <div className="mx-auto max-w-xl text-center reveal-on-scroll">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-forest-800/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.16em] text-forest-700 mb-2.5">
            <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
            How We Work
          </div>
          <h2 className="mt-2 font-display text-3xl font-medium text-forest-950 md:text-[38px]">
            From Enquiry to Project Delivery
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr_auto_1fr] lg:items-start lg:gap-3 reveal-on-scroll delay-100">
          {steps.map((step, i) => (
            <Fragment key={step.title}>
              <div className="flex items-start gap-4 lg:flex-col lg:items-center lg:text-center">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white text-forest-700 shadow-sm ring-1 ring-forest-900/10">
                  <step.icon className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <div className="lg:mt-2">
                  <h3 className="text-[14px] font-bold text-forest-950">{step.title}</h3>
                  <p className="mt-1 max-w-[11.5rem] text-[12px] leading-relaxed text-forest-900/65 lg:mx-auto">
                    {step.desc}
                  </p>
                </div>
              </div>
              {i < steps.length - 1 && (
                <ArrowRight
                  className="hidden h-4 w-4 shrink-0 self-start text-forest-900/25 lg:mt-4 lg:block"
                />
              )}
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
