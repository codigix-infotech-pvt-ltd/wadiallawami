import Image from "next/image";
import { ArrowRight, MessageCircle } from "lucide-react";
import type { FeaturedProduct } from "@/lib/featuredProducts";
import { siteContact } from "@/lib/siteContact";
import Placeholder from "@/components/Placeholder";

function enquiryHref(categoryTitle: string, product: FeaturedProduct) {
  const text = encodeURIComponent(
    `Hello Wadi Al Lawami! I would like to enquire about "${product.name}" (${product.spec}) from ${categoryTitle}. Could you share availability and pricing?`
  );
  return `${siteContact.whatsappSalesHref}?text=${text}`;
}

export default function ProductTile({
  product,
  image,
  categoryTitle,
}: {
  product: FeaturedProduct;
  image?: string;
  categoryTitle: string;
}) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-forest-900/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-forest-950">
        {image ? (
          <Image
            src={image}
            alt={`${product.name} at Wadi Al Lawami, Oman`}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          <Placeholder
            icon={product.icon}
            palette={product.palette}
            alt={`${product.name}`}
            className="absolute inset-0 h-full w-full"
          />
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest-950/40 via-transparent to-transparent" />
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-display text-[15.5px] font-bold leading-snug text-forest-950">
          {product.name}
        </h3>
        <p className="mt-1.5 flex-1 text-[12.5px] leading-relaxed text-forest-900/65">
          {product.spec}
        </p>
        <a
          href={enquiryHref(categoryTitle, product)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center justify-between gap-2 border-t border-forest-900/10 pt-3 text-[12px] font-bold text-emerald-700 transition-colors hover:text-emerald-900"
        >
          <span className="inline-flex items-center gap-1.5">
            <MessageCircle className="h-3.5 w-3.5" />
            Enquire on WhatsApp
          </span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </a>
      </div>
    </article>
  );
}
