import Image from "next/image";
import { Sprout, ShoppingCart, Building2, Headset, ArrowRight, MessageCircle } from "lucide-react";
import { siteContact } from "@/lib/siteContact";

const departments = [
  {
    title: "Plants & Nursery",
    category: "Retail & Villa Supply",
    desc: "Acclimatized specimen palms, desert-hardy shrubs, indoor exotics, and seasonal flowering varieties.",
    image: "/images/about_heritage_nursery.webp",
    icon: Sprout,
    href: siteContact.whatsappSalesHref,
    btnText: "WhatsApp Nursery",
  },
  {
    title: "Garden Products & Soil",
    category: "Substrates & Hardware",
    desc: "Premium potting mixes, organic amendments, fertilizers, Italian terracotta pots, and drip systems.",
    image: "/images/category_pots.webp",
    icon: ShoppingCart,
    href: siteContact.whatsappSalesHref,
    btnText: "Inquire Products",
  },
  {
    title: "Wholesale & Projects",
    category: "Commercial & Government",
    desc: "Large-scale contractor supply, BOQ plant scheduling, container media batches, and dedicated fleet delivery.",
    image: "/images/project_luxury_resort.webp",
    icon: Building2,
    href: siteContact.whatsappProjectsHref,
    btnText: "Contact Projects Team",
  },
  {
    title: "Expert Consultation",
    category: "Agronomy & Planning",
    desc: "On-site landscape advisory, salinity-resistant species selection, and tailored soil prep strategies.\n\n**Praveen:** +968 99363451",
    image: "/images/nursery_greenhouse.webp",
    icon: Headset,
    href: `tel:${siteContact.phoneAgronomy.replace(/\s+/g, "")}`,
    btnText: "Call Agronomist",
  },
];

export default function GetInTouch() {
  return (
    <section className="bg-cream-100/70 py-16 md:py-24 border-b border-forest-900/5">
      <div className="container-page">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div className="max-w-2xl reveal-on-scroll">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-forest-100/80 px-3.5 py-1 text-[11.5px] font-bold uppercase tracking-[0.16em] text-forest-800">
              Department Enquiries
            </span>
            <h2 className="mt-3 font-display text-[30px] font-medium leading-tight text-forest-950 md:text-[38px]">
              How Can We Help You Grow?
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-forest-900/70">
              Choose the dedicated department below to get directly connected with our specialized nursery horticulturists, product specialists, or project engineers.
            </p>
          </div>


        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 reveal-on-scroll delay-100">
          {departments.map((dept) => {
            const Icon = dept.icon;
            return (
              <div
                key={dept.title}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl bg-white border border-forest-900/10 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:border-forest-700/40"
              >
                {/* Visual Image Header */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-forest-950">
                  <Image
                    src={dept.image}
                    alt={dept.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-108"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-forest-950/20 to-transparent" />
                  
                  {/* Badge & Icon */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                    <span className="rounded-full bg-forest-950/70 px-2.5 py-0.5 text-[10.5px] font-semibold tracking-wide text-cream-100 backdrop-blur-md border border-white/15">
                      {dept.category}
                    </span>
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-white/90 text-forest-900 shadow-md backdrop-blur-sm">
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                  </div>

                  <h3 className="absolute bottom-3 left-3 right-3 text-[16px] font-bold leading-tight text-white drop-shadow-md">
                    {dept.title}
                  </h3>
                </div>

                {/* Content Body */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <p className="text-[13px] leading-relaxed text-forest-900/70 whitespace-pre-line">
                    {dept.desc.split("**").map((part, index) => 
                      index % 2 === 1 ? <strong key={index} className="text-forest-900">{part}</strong> : part
                    )}
                  </p>

                  <div className="mt-5 pt-4 border-t border-forest-900/5">
                    <a
                      href={dept.href}
                      target={dept.href.startsWith("http") ? "_blank" : undefined}
                      rel={dept.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-forest-50 py-2.5 px-3 text-[12.5px] font-semibold text-forest-900 transition-all duration-200 group-hover:bg-forest-700 group-hover:text-white"
                    >
                      {dept.href.includes("wa.me") ? (
                        <MessageCircle className="h-3.5 w-3.5 text-forest-700 group-hover:text-white transition-colors" />
                      ) : (
                        <ArrowRight className="h-3.5 w-3.5 text-forest-700 group-hover:text-white transition-colors" />
                      )}
                      <span>{dept.btnText}</span>
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

