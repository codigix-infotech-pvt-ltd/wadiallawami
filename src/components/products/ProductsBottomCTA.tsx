import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import type { ProductCategory } from "@/lib/productCategories";

export default function ProductsBottomCTA({ category }: { category: ProductCategory }) {
  const { bottomCTA } = category;
  return (
    <></>
    // <section className="relative overflow-hidden bg-forest-900">
    //   <div className="absolute inset-0 bg-gradient-to-br from-forest-800 via-forest-900 to-forest-950" />
    //   <svg
    //     className="absolute inset-0 h-full w-full opacity-15"
    //     viewBox="0 0 1200 320"
    //     preserveAspectRatio="xMidYMid slice"
    //   >
    //     {Array.from({ length: 14 }).map((_, i) => (
    //       <rect
    //         key={i}
    //         x={10 + i * 88}
    //         y={180}
    //         width="12"
    //         height={110 + (i % 3) * 14}
    //         rx="6"
    //         fill="#0f2118"
    //         opacity="0.5"
    //       />
    //     ))}
    //   </svg>

    //   <div className="container-page relative flex flex-col gap-10 py-14 md:flex-row md:items-center md:justify-between md:py-16">
    //     <div className="max-w-md">
    //       <h2 className="font-display text-[26px] font-medium leading-tight text-white md:text-[30px]">
    //         {bottomCTA.title}
    //       </h2>
    //       <p className="mt-3 text-[14px] leading-relaxed text-cream-200/75">
    //         {bottomCTA.desc}
    //       </p>
    //       <div className="mt-6 flex flex-wrap gap-3">
    //         <Link
    //           href="/contact"
    //           className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-forest-900 transition-colors hover:bg-cream-200"
    //         >
    //           Send an Enquiry
    //           <ArrowRight className="h-4 w-4" />
    //         </Link>
    //         <a
    //           href="https://wa.me/96899259467?text=Hello%20Wadi%20Al%20Lawami!%20I%20have%20an%20enquiry%20regarding%20your%20products."
    //           target="_blank"
    //           rel="noopener noreferrer"
    //           className="inline-flex items-center gap-2 rounded-full bg-forest-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-forest-500"
    //         >
    //           <MessageCircle className="h-4 w-4" />
    //           WhatsApp Us
    //         </a>
    //       </div>
    //     </div>

    //     <div className="grid gap-6 sm:grid-cols-3 md:gap-8">
    //       {bottomCTA.points.map((p) => (
    //         <div key={p.label} className="flex items-start gap-3 md:flex-col md:items-start">
    //           <p.icon className="h-5 w-5 shrink-0 text-cream-200/80" strokeWidth={1.5} />
    //           <div>
    //             <h3 className="text-[13px] font-semibold text-white">{p.label}</h3>
    //             <p className="mt-0.5 text-[12px] leading-snug text-cream-200/65">{p.desc}</p>
    //           </div>
    //         </div>
    //       ))}
    //     </div>
    //   </div>
    // </section>
  );
}
