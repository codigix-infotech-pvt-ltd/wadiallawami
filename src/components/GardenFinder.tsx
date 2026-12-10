import Link from "next/link";
import { ArrowRight, MessageCircleQuestion } from "lucide-react";

export default function GardenFinder() {
  return (
    <section className="bg-cream-300/50 py-16 md:py-20">
      <div className="container-page flex flex-col items-center gap-5 text-center">
        <span className="grid h-12 w-12 place-items-center rounded-full bg-white ring-1 ring-forest-900/10">
          <MessageCircleQuestion className="h-5 w-5 text-forest-700" strokeWidth={1.5} />
        </span>
        <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-forest-600">
          Still Not Sure?
        </p>
        <h2 className="max-w-xl font-display text-2xl font-medium leading-tight text-forest-950 md:text-3xl">
          Tell Us What You&apos;re Growing. We&apos;ll Tell You What You
          Need.
        </h2>
        <p className="max-w-lg text-[14px] leading-relaxed text-forest-900/65">
          Send us a photo of your space, or just describe what you&apos;re
          planting, and our team will point you to the right plants, growing
          media and products, no product-catalogue guesswork required.
        </p>
        <Link
          href="/contact"
          className="mt-2 inline-flex items-center gap-2 rounded-full bg-forest-700 px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-forest-800"
        >
          Ask Wadi Al Lawami
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
