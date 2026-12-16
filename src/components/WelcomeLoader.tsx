"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Sparkles, Sprout } from "lucide-react";

interface PageMeta {
  preTitle: string;
  title: string;
  arabicTitle: string;
  subtitle: string;
}

const getPageMeta = (path: string): PageMeta => {
  const cleanPath = (path.split("#")[0] || "/").replace(/\/$/, "") || "/";

  if (cleanPath === "/") {
    return {
      preTitle: "Welcome To",
      title: "Wadi Al Lawami International LLC",
      arabicTitle: "الصفحة الرئيسية · وادي اللوامي العالمية ش.م.م",
      subtitle: "Where Oman Comes to Grow · Plants, Nursery & Garden Living",
    };
  }

  if (cleanPath.startsWith("/about")) {
    return {
      preTitle: "Our Story & Leadership",
      title: "About Wadi Al Lawami International LLC",
      arabicTitle: "من نحن · وادي اللوامي العالمية",
      subtitle: "Rooted in Oman Since 1987 · Over 35 Years of Botanical Heritage",
    };
  }

  if (cleanPath.startsWith("/nursery")) {
    return {
      preTitle: "Growing Grounds & Stock",
      title: "Nursery Facilities",
      arabicTitle: "مشاتل وادي اللوامي ومواقع الزراعة",
      subtitle: "Seeb & Mabelah Growing Grounds · Climate-Hardened Specimen Stock",
    };
  }

  if (cleanPath.startsWith("/wholesale")) {
    return {
      preTitle: "Commercial & Landscaping",
      title: "Wholesale & Project Supply",
      arabicTitle: "توريد المشاريع والجملة",
      subtitle: "Contractor, Municipal & Development Plant Procurement",
    };
  }

  if (cleanPath.startsWith("/contact")) {
    return {
      preTitle: "Reach Out To Us",
      title: "Contact & Locations",
      arabicTitle: "تواصل معنا · فروعنا في عمان",
      subtitle: "Retail Garden Centres in Seeb & Mabelah · Direct WhatsApp & Support",
    };
  }

  if (cleanPath.startsWith("/products")) {
    if (cleanPath.includes("pots-planters")) {
      return {
        preTitle: "Decorative Planters Collection",
        title: "Pots & Planters",
        arabicTitle: "الأواني والأحواض الزراعية",
        subtitle: "Terracotta, Concrete, Resin & Luxury Architectural Planters",
      };
    }
    if (cleanPath.includes("seeds-propagation")) {
      return {
        preTitle: "Cultivation & Germination",
        title: "Seeds & Propagation",
        arabicTitle: "البذور ومستلزمات التكاثر",
        subtitle: "Flower Seeds, Vegetable Varieties, Seedling Trays & Substrates",
      };
    }
    if (cleanPath.includes("soil-growing-media")) {
      return {
        preTitle: "Substrates & Fertilisers",
        title: "Soil & Growing Media",
        arabicTitle: "التربة الزراعية والبيئات الخصبة",
        subtitle: "Enriched Potting Mixes, Peat Moss, Perlite & Soil Conditioners",
      };
    }
    if (cleanPath.includes("watering-irrigation")) {
      return {
        preTitle: "Water Conservation & Systems",
        title: "Watering & Irrigation",
        arabicTitle: "أنظمة الري والري بالتنقيط",
        subtitle: "Commercial & Garden Drip Kits, Automatic Timers & Sprinklers",
      };
    }
    if (cleanPath.includes("garden-care-tools")) {
      return {
        preTitle: "Maintenance & Equipment",
        title: "Garden Care & Tools",
        arabicTitle: "أدوات ومستلزمات العناية بالحدائق",
        subtitle: "Ergonomic Pruners, Shears, Garden Tools & Plant Protection",
      };
    }
    return {
      preTitle: "Garden Supplies",
      title: "Products Catalog",
      arabicTitle: "منتجات ومستلزمات الحدائق",
      subtitle: "Acclimatized Plants, Planters, Media & Complete Garden Essentials",
    };
  }

  const segments = cleanPath.replace(/^\//, "").split("/");
  const first = segments[0] || "Page";
  const formatted = first
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

  return {
    preTitle: "Loading",
    title: formatted,
    arabicTitle: "وادي اللوامي العالمية",
    subtitle: "Where Oman Comes to Grow",
  };
};

export default function WelcomeLoader() {
  const pathname = usePathname();
  const [activePath, setActivePath] = useState<string>(pathname);
  const [isVisible, setIsVisible] = useState(true);
  const [isExiting, setIsExiting] = useState(false);
  const isFirstLoad = useRef(true);
  const hideTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Trigger loading screen on initial mount AND on every page navigation click
  useEffect(() => {
    setActivePath(pathname);
    setIsVisible(true);
    setIsExiting(false);

    // Initial load displays for ~1.4s; page transitions for ~750ms
    const displayDuration = isFirstLoad.current ? 1400 : 750;
    isFirstLoad.current = false;

    if (hideTimerRef.current) {
      clearTimeout(hideTimerRef.current);
    }

    hideTimerRef.current = setTimeout(() => {
      setIsExiting(true);
      hideTimerRef.current = setTimeout(() => {
        setIsVisible(false);
        setIsExiting(false);
      }, 400);
    }, displayDuration);

    return () => {
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    };
  }, [pathname]);

  // Intercept click on internal links to immediately trigger the transition
  useEffect(() => {
    const handleLinkClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement).closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href) return;

      if (
        href.startsWith("http") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:") ||
        anchor.getAttribute("target") === "_blank" ||
        e.ctrlKey ||
        e.metaKey ||
        e.shiftKey
      ) {
        return;
      }

      const targetPath = (href.split("#")[0] || "/").replace(/\/$/, "") || "/";
      const currentPath = (pathname.split("#")[0] || "/").replace(/\/$/, "") || "/";

      if (targetPath && targetPath !== currentPath) {
        setActivePath(targetPath);
        setIsVisible(true);
        setIsExiting(false);
      }
    };

    document.addEventListener("click", handleLinkClick, { capture: true });
    return () => {
      document.removeEventListener("click", handleLinkClick, { capture: true });
    };
  }, [pathname]);

  const handleDismiss = () => {
    setIsExiting(true);
    setTimeout(() => {
      setIsVisible(false);
      setIsExiting(false);
    }, 200);
  };

  if (!isVisible) return null;

  const meta = getPageMeta(activePath);

  return (
    <aside
      aria-label={`Loading ${meta.title}`}
      aria-busy={isVisible}
      onClick={handleDismiss}
      className={`fixed inset-0 z-[99999] flex flex-col items-center justify-center p-4 transition-all duration-500 ease-out select-none cursor-pointer ${
        isExiting
          ? "opacity-0 scale-[1.02] pointer-events-none"
          : "opacity-100 scale-100"
      } bg-black/35 backdrop-blur-[6px] text-white`}
    >
      {/* Top right quick skip button */}
      <div className="absolute top-5 right-5 z-20">
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleDismiss();
          }}
          type="button"
          aria-label="Skip transition"
          className="group flex items-center gap-1.5 rounded-full border border-white/20 bg-forest-950/60 backdrop-blur-md px-3 py-1 text-[11px] font-medium text-emerald-200 hover:text-white hover:bg-forest-900/80 hover:border-emerald-400/50 transition-all cursor-pointer shadow-lg active:scale-95"
        >
          <span>Skip</span>
          <span className="text-[12px] text-emerald-400 group-hover:translate-x-0.5 transition-transform">
            →
          </span>
        </button>
      </div>

      {/* Floating Center Glass Card */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 sm:px-10 py-8 sm:py-9 max-w-lg w-full rounded-3xl bg-[#092216]/85 border border-emerald-400/30 shadow-[0_20px_60px_rgba(0,0,0,0.55)] backdrop-blur-xl">
        
        {/* Animated Central Emblem with Ripple & Orbit Ring */}
        <div className="relative mb-6">
          {/* Concentric Expanding Ripple Waves */}
          <div className="absolute inset-0 rounded-full border-2 border-emerald-400/40 animate-loader-ripple pointer-events-none" />
          <div className="absolute inset-0 rounded-full border-2 border-amber-400/35 animate-loader-ripple-delayed pointer-events-none" />

          {/* Orbital Ring with Traveling Satellite Particle */}
          <div className="absolute -inset-4 rounded-full border border-emerald-400/25 animate-orbital-spin pointer-events-none">
            <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 h-3 w-3 rounded-full bg-gradient-to-r from-amber-300 to-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.9)] ring-2 ring-white/50" />
          </div>

          {/* Counter-Rotating Dashed Gold Ring */}
          <div className="absolute -inset-2 rounded-full border border-dashed border-amber-300/30 animate-spin-reverse-slow pointer-events-none" />

          {/* Central Pulsing Golden Glow */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-emerald-500/30 to-amber-400/30 blur-xl scale-125 animate-pulse" />

          {/* Living Logo Emblem (Float + Breathing Pulse) */}
          <div className="relative h-20 w-20 sm:h-24 sm:w-24 rounded-full overflow-hidden bg-forest-950 p-1 shadow-2xl ring-2 ring-emerald-400/50 border border-white/20 animate-pulse-logo animate-float-slow">
            <div className="relative h-full w-full rounded-full overflow-hidden bg-forest-900">
              <Image
                src="/wal-logo.webp"
                alt="Wadi Al Lawami International LLC Emblem"
                fill
                sizes="96px"
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* Animated Sprout Emblem */}
          <div className="absolute -bottom-1 -right-1 bg-gradient-to-br from-emerald-500 to-forest-800 text-amber-200 rounded-full p-1.5 shadow-lg border border-emerald-300/50 ring-2 ring-forest-950 animate-bounce">
            <Sprout className="h-3.5 w-3.5" />
          </div>
        </div>

        {/* Dynamic Category Pill Badge */}
        <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-950/80 backdrop-blur-md px-3.5 py-1 text-[10.5px] font-semibold uppercase tracking-[0.22em] text-emerald-300 shadow-inner mb-2.5">
          <Sparkles className="h-3 w-3 text-amber-300 animate-spin-slow" />
          <span>{meta.preTitle}</span>
        </div>

        {/* Dynamic Page Title in Fraunces Serif */}
        <div className="space-y-1">
          <h1 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white drop-shadow-md leading-[1.15]">
            {meta.title}
          </h1>

          {/* Arabic Page Title */}
          <p
            dir="rtl"
            className="text-[16px] sm:text-[18px] text-emerald-300/90 font-medium tracking-wide pt-0.5"
            style={{ fontFamily: "serif" }}
          >
            {meta.arabicTitle}
          </p>
        </div>

        {/* Animated Expanding Glow Accent Line */}
        <div className="my-3.5 flex justify-center">
          <div className="h-0.5 rounded-full bg-gradient-to-r from-emerald-500 via-amber-300 to-emerald-500 animate-glow-line" />
        </div>

        {/* Dynamic Subtitle */}
        <p className="text-[12.5px] sm:text-[13.5px] text-emerald-100/80 font-sans tracking-wide max-w-sm">
          {meta.subtitle}
        </p>

        {/* Animated Bouncing Loading Wave Dots */}
        <div className="mt-5 flex items-center justify-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-bounce shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
          <span
            className="h-2 w-2 rounded-full bg-amber-300 animate-bounce shadow-[0_0_8px_rgba(252,211,77,0.8)]"
            style={{ animationDelay: "150ms" }}
          />
          <span
            className="h-2 w-2 rounded-full bg-emerald-400 animate-bounce shadow-[0_0_8px_rgba(52,211,153,0.8)]"
            style={{ animationDelay: "300ms" }}
          />
        </div>
      </div>
    </aside>
  );
}
