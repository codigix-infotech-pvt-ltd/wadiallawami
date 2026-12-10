import { ArrowRight, MessageCircle } from "lucide-react";
import { siteContact } from "@/lib/siteContact";

export default function BottomCTA() {
  return (
    <></>
    // <section id="whatsapp" className="relative overflow-hidden bg-forest-900">
    //   <div className="absolute inset-0 bg-gradient-to-r from-forest-800 via-forest-900 to-forest-950" />
    //   <svg
    //     className="absolute inset-0 h-full w-full opacity-15"
    //     viewBox="0 0 1200 260"
    //     preserveAspectRatio="xMidYMid slice"
    //   >
    //     {Array.from({ length: 14 }).map((_, i) => (
    //       <rect
    //         key={i}
    //         x={10 + i * 88}
    //         y={140}
    //         width="12"
    //         height={100 + (i % 3) * 14}
    //         rx="6"
    //         fill="#0f2118"
    //         opacity="0.5"
    //       />
    //     ))}
    //   </svg>

    //   <div className="container-page relative grid gap-10 py-14 sm:grid-cols-2 md:py-16">
    //     <div className="flex flex-col items-start gap-4">
    //       <h3 className="font-display text-2xl font-medium text-white md:text-[28px]">
    //         What Are You Looking For?
    //       </h3>
    //       <p className="text-[14px] text-cream-200/70">
    //         Tell us what you need. Our team will get back to you.
    //       </p>
    //       <a
    //         href="#advice"
    //         className="inline-flex items-center gap-2 rounded-full bg-forest-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-forest-500"
    //       >
    //         Send Enquiry
    //         <ArrowRight className="h-4 w-4" />
    //       </a>
    //     </div>

    //     <div className="flex flex-col items-start gap-4 sm:items-end sm:text-right">
    //       <h3 className="font-display text-2xl font-medium text-white md:text-[28px]">
    //         Prefer WhatsApp?
    //       </h3>
    //       <p className="text-[14px] text-cream-200/70">
    //         Speak directly with our team.
    //       </p>
    //       <a
    //         href={siteContact.whatsappSalesHref}
    //         target="_blank"
    //         rel="noopener noreferrer"
    //         className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-forest-900 transition-colors hover:bg-cream-200"
    //       >
    //         <MessageCircle className="h-4 w-4" />
    //         WhatsApp Us
    //       </a>
    //     </div>
    //   </div>
    // </section>
  );
}
