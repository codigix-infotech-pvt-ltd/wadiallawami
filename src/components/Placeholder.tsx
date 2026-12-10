import Image from "next/image";
import { LucideIcon } from "lucide-react";

const palettes: Record<string, string> = {
  forest: "from-forest-800 via-forest-700 to-forest-900",
  moss: "from-forest-600 via-forest-700 to-forest-950",
  clay: "from-[#b98a5e] via-[#a9754a] to-[#7c5535]",
  sand: "from-[#e4d6b4] via-[#d8c69c] to-[#b99f6f]",
  navy: "from-navy-800 via-navy-900 to-[#0b141c]",
  bloom: "from-[#c96f8a] via-[#a9506b] to-[#6f2f42]",
  soil: "from-[#6b4a34] via-[#4f3423] to-[#2c1c12]",
  water: "from-[#4d7c8a] via-[#2f5a68] to-[#173540]",
};

export default function Placeholder({
  src,
  icon: Icon,
  label,
  alt,
  palette = "forest",
  className = "",
  iconClassName = "",
  priority = false,
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 18vw",
}: {
  src?: string;
  icon?: LucideIcon;
  /** Visible caption rendered over the bottom of the image (used sparingly, matching the source design). */
  label?: string;
  /** Non-visible accessible description (role="img" aria-label) — use for SEO/alt-text parity with real photos. */
  alt?: string;
  palette?: keyof typeof palettes | string;
  className?: string;
  iconClassName?: string;
  priority?: boolean;
  sizes?: string;
}) {
  const grad = palettes[palette] ?? palettes.forest;

  if (src) {
    return (
      <div
        className={`relative overflow-hidden group bg-forest-950 ${className}`}
        {...(alt ? { role: "img", "aria-label": alt } : {})}
      >
        <Image
          src={src}
          alt={alt || label || "Wadi Al Lawami Nursery & Botanical Photography"}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Soft atmospheric gradient vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950/70 via-transparent to-black/15 pointer-events-none" />

        {Icon && (
          <div className="absolute top-3.5 right-3.5 pointer-events-none">
            <span className="grid place-items-center rounded-full bg-black/35 p-2 backdrop-blur-md ring-1 ring-white/25 text-white shadow-sm">
              <Icon className={`h-4 w-4 ${iconClassName}`} strokeWidth={1.75} aria-hidden="true" />
            </span>
          </div>
        )}

        {label && (
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest-950/85 via-forest-950/50 to-transparent px-3.5 pb-3 pt-8 pointer-events-none">
            <span className="text-[12px] font-semibold leading-tight tracking-wide text-white drop-shadow-sm">
              {label}
            </span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br ${grad} ${className}`}
      {...(alt ? { role: "img", "aria-label": alt } : {})}
    >
      {/* soft vignette for depth */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-white/10" />

      {/* botanical motif field */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.16] mix-blend-overlay"
        viewBox="0 0 200 200"
        preserveAspectRatio="none"
      >
        <path d="M0 140 Q 40 100 80 140 T 160 130 T 200 150 V200 H0 Z" fill="white" />
        <path d="M0 170 Q 50 150 100 172 T 200 165 V200 H0 Z" fill="white" opacity="0.6" />
        <circle cx="24" cy="30" r="10" fill="white" opacity="0.35" />
        <circle cx="176" cy="46" r="16" fill="white" opacity="0.25" />
        <circle cx="150" cy="20" r="6" fill="white" opacity="0.4" />
      </svg>

      {/* fine diagonal texture for a less-flat surface */}
      <svg className="absolute inset-0 h-full w-full opacity-[0.08]" preserveAspectRatio="none">
        <pattern id="diag" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(20)">
          <line x1="0" y1="0" x2="0" y2="14" stroke="white" strokeWidth="1" />
        </pattern>
        <rect width="100%" height="100%" fill="url(#diag)" />
      </svg>

      {Icon && (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="grid place-items-center rounded-full bg-white/10 p-4 backdrop-blur-[1px] ring-1 ring-white/15">
            <Icon
              className={`h-7 w-7 text-white/85 sm:h-8 sm:w-8 ${iconClassName}`}
              strokeWidth={1.25}
              aria-hidden="true"
            />
          </span>
        </div>
      )}

      {label && (
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent px-3 pb-2.5 pt-6">
          <span className="text-[11px] font-medium leading-tight tracking-wide text-white/90">
            {label}
          </span>
        </div>
      )}
    </div>
  );
}
