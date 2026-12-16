"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  MessageCircle,
  ChevronDown,
  Amphora,
  Sprout,
  Shovel,
  Droplet,
  Wrench,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { siteContact } from "@/lib/siteContact";
import GoogleTranslate from "@/components/GoogleTranslate";

export const productDropdownItems = [
  {
    label: "Pots & Planters",
    href: "/products/pots-planters",
    desc: "Terracotta, resin, concrete & decorative planters",
    icon: Amphora,
    tag: "48+ items",
  },
  {
    label: "Seeds & Propagation",
    href: "/products/seeds-propagation",
    desc: "Vegetable seeds, flower seeds & seedling trays",
    icon: Sprout,
    tag: "36+ items",
  },
  {
    label: "Soil & Growing Media",
    href: "/products/soil-growing-media",
    desc: "Potting mixes, compost, perlite & fertilisers",
    icon: Shovel,
    tag: "32+ items",
  },
  {
    label: "Watering & Irrigation",
    href: "/products/watering-irrigation",
    desc: "Drip kits, sprinklers, timers & hoses",
    icon: Droplet,
    tag: "40+ items",
  },
  {
    label: "Garden Care & Tools",
    href: "/products/garden-care-tools",
    desc: "Hand tools, shears, protection & equipment",
    icon: Wrench,
    tag: "44+ items",
  },
];

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Nursery", href: "/nursery" },
  { label: "Products", href: "/products/pots-planters", hasDropdown: true },
  { label: "Wholesale & Project Supply", href: "/wholesale" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(true);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  const isProductActive = pathname.startsWith("/products");

  const isActive = (href: string) => {
    const path = href.split("#")[0] || "/";
    if (path === "/") return pathname === "/";
    if (path.startsWith("/products")) return pathname.startsWith("/products");
    if (path.startsWith("/nursery")) return pathname.startsWith("/nursery");
    return pathname === path;
  };

  // Scroll detection for dynamic transparency
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setProductsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close dropdown on route change
  useEffect(() => {
    setProductsOpen(false);
    setOpen(false);
  }, [pathname]);

  // Pages that start on a light background (no dark hero) need the solid header from the top.
  const lightTopPage =
    pathname.startsWith("/blog") ||
    pathname.startsWith("/privacy-policy") ||
    pathname.startsWith("/terms-and-conditions");

  const isSolid = scrolled || open || lightTopPage;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isSolid
        ? "bg-[#faf8f2]/95 backdrop-blur-md border-b border-forest-900/10 shadow-sm py-0"
        : "bg-transparent border-b border-transparent py-1.5"
        }`}
    >
      <div className="container-page flex h-16 items-center justify-between gap-4 md:h-20">
        {/* Brand Logo & Name */}
        <Link href="/" className="flex items-center gap-3 group shrink-0">
          <div className={`relative h-10 w-10 shrink-0 overflow-hidden rounded-full transition-transform duration-200 group-hover:scale-105 shadow-sm md:h-12 md:w-12 ${isSolid ? " ring-forest-700/20" : "ring-2 ring-white/30"
            }`}>
            <Image
              src="/wal-logo.webp"
              alt="Wadi Al Lawami"
              fill
              sizes="48px"
              className="object-cover"
              priority
            />
          </div>
          {/* <span className="leading-tight">
            <span
              className={`block font-display text-[15px] font-semibold tracking-[0.04em] md:text-base transition-colors duration-200 ${
                isSolid ? "text-forest-900" : "text-white drop-shadow-md"
              }`}
            >
              WADI AL LAWAMI
            </span>
            <span
              className={`block text-[10px] tracking-[0.12em] transition-colors duration-200 ${
                isSolid ? "text-forest-700/70" : "text-cream-200/80 drop-shadow-sm"
              }`}
            >
              Plants · Nursery · Garden Supplies
            </span>
          </span> */}
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 xl:gap-3 xl:flex">
          {navLinks.map((link) => {
            if (link.hasDropdown) {
              return (
                <div
                  key={link.label}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => setProductsOpen(true)}
                  onMouseLeave={() => setProductsOpen(false)}
                >
                  <button
                    type="button"
                    onClick={() => setProductsOpen((prev) => !prev)}
                    className={`group inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[13.5px] font-medium transition-all duration-200 ${isSolid
                      ? isProductActive || productsOpen
                        ? "bg-forest-900/10 text-forest-950 font-semibold"
                        : "text-forest-900/80 hover:bg-forest-900/5 hover:text-forest-950"
                      : isProductActive || productsOpen
                        ? "bg-white/20 text-white font-semibold backdrop-blur-md border border-white/20"
                        : "text-cream-100/90 hover:bg-white/10 hover:text-white"
                      }`}
                    aria-expanded={productsOpen}
                    aria-haspopup="true"
                  >
                    <span>{link.label}</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${productsOpen ? "rotate-180" : ""
                        } ${isSolid
                          ? productsOpen ? "text-forest-900" : "text-forest-900/60 group-hover:text-forest-900"
                          : "text-cream-200 group-hover:text-white"
                        }`}
                    />
                  </button>

                  {/* Dropdown Menu */}
                  {productsOpen && (
                    <div className="absolute left-0 top-full pt-2 w-[380px] z-[999]">
                      <div className="overflow-hidden rounded-2xl border border-forest-900/15 bg-white p-3 shadow-2xl ring-1 ring-black/10 animate-in fade-in slide-in-from-top-2 duration-150">
                        <div className="mb-2 flex items-center justify-between border-b border-forest-900/10 px-3 pb-2.5 pt-1">
                          <span className="flex items-center gap-1.5 text-[11.5px] font-bold uppercase tracking-[0.08em] text-forest-800">
                            <Sparkles className="h-3.5 w-3.5 text-amber-600" />
                            Product Categories
                          </span>
                          <span className="text-[11px] font-medium text-forest-900/50">Explore Catalog</span>
                        </div>

                        <div className="space-y-1">
                          {productDropdownItems.map((item) => {
                            const isCurrent = pathname === item.href;
                            const Icon = item.icon;
                            return (
                              <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setProductsOpen(false)}
                                className={`group flex items-start gap-3 rounded-xl p-2.5 transition-all duration-150 ${isCurrent
                                  ? "bg-forest-900 text-white shadow-md"
                                  : "text-forest-950 hover:bg-forest-900/5"
                                  }`}
                              >
                                <span
                                  className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg transition-colors ${isCurrent
                                    ? "bg-white/20 text-white"
                                    : "bg-forest-900/10 text-forest-800 group-hover:bg-forest-800 group-hover:text-white"
                                    }`}
                                >
                                  <Icon className="h-4 w-4" />
                                </span>
                                <div className="min-w-0 flex-1">
                                  <div className="flex items-center justify-between gap-1">
                                    <span
                                      className={`text-[13.5px] font-semibold ${isCurrent ? "text-white" : "text-forest-950"
                                        }`}
                                    >
                                      {item.label}
                                    </span>
                                    <span
                                      className={`text-[10.5px] font-medium px-2 py-0.5 rounded-full ${isCurrent
                                        ? "bg-white/25 text-white"
                                        : "bg-forest-900/10 text-forest-800 font-medium"
                                        }`}
                                    >
                                      {item.tag}
                                    </span>
                                  </div>
                                  <p
                                    className={`mt-0.5 line-clamp-1 text-[12px] leading-snug ${isCurrent ? "text-cream-200/90" : "text-forest-900/70"
                                      }`}
                                  >
                                    {item.desc}
                                  </p>
                                </div>
                              </Link>
                            );
                          })}
                        </div>

                        {/* Dropdown Bottom Wholesale Teaser */}
                        <div className="mt-2.5 rounded-xl border border-forest-900/10 bg-forest-900/5 p-2.5">
                          <Link
                            href="/wholesale"
                            onClick={() => setProductsOpen(false)}
                            className="flex items-center justify-between text-[12px] font-medium text-forest-900 hover:text-forest-950"
                          >
                            <span>Need commercial or bulk supply?</span>
                            <span className="inline-flex items-center gap-1 font-bold text-forest-800 hover:underline">
                              Wholesale <ArrowRight className="h-3.5 w-3.5" />
                            </span>
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            const active = isActive(link.href);

            return (
              <Link
                key={link.label}
                href={link.href}
                className={`whitespace-nowrap rounded-full px-3.5 py-2 text-[13.5px] font-medium transition-all duration-200 ${isSolid
                  ? active
                    ? "bg-forest-900/10 text-forest-950 font-semibold"
                    : "text-forest-900/80 hover:bg-forest-900/5 hover:text-forest-950"
                  : active
                    ? "bg-white/20 text-white font-semibold backdrop-blur-md border border-white/20"
                    : "text-cream-100/90 hover:bg-white/10 hover:text-white"
                  }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Action Button & Translate */}
        <div className="hidden items-center gap-3 xl:flex">
          <GoogleTranslate isSolid={isSolid} />
          <a
            href={siteContact.whatsappBannerHref}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-semibold transition-all duration-200 ${isSolid
              ? "bg-forest-700 text-white shadow-sm hover:bg-forest-800"
              : "bg-emerald-500 text-forest-950 font-bold shadow-lg shadow-emerald-950/30 hover:bg-emerald-400 hover:scale-[1.02] active:scale-95"
              }`}
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp Us
          </a>
        </div>

        {/* Mobile menu trigger */}
        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className={`grid h-10 w-10 place-items-center rounded-full transition-colors xl:hidden ${isSolid
            ? "text-forest-900 hover:bg-forest-900/5"
            : "text-white hover:bg-white/10"
            }`}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="border-t border-forest-900/10 bg-[#faf8f2] px-5 pb-6 pt-3 xl:hidden shadow-2xl max-h-[85vh] overflow-y-auto animate-in fade-in slide-in-from-top duration-200">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => {
              if (link.hasDropdown) {
                return (
                  <div key={link.label} className="flex flex-col">
                    <button
                      type="button"
                      onClick={() => setMobileProductsOpen((v) => !v)}
                      className={`flex items-center justify-between rounded-xl px-3.5 py-3 text-[15px] font-semibold transition-colors ${isProductActive
                        ? "bg-forest-900 text-white"
                        : "text-forest-950 bg-forest-900/5"
                        }`}
                    >
                      <span>{link.label}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${mobileProductsOpen ? "rotate-180" : ""
                          }`}
                      />
                    </button>

                    {mobileProductsOpen && (
                      <div className="mt-2 space-y-1.5 rounded-xl border border-forest-900/10 bg-white p-2 shadow-sm">
                        {productDropdownItems.map((item) => {
                          const isCurrent = pathname === item.href;
                          const Icon = item.icon;
                          return (
                            <Link
                              key={item.href}
                              href={item.href}
                              onClick={() => setOpen(false)}
                              className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-[14px] transition-colors ${isCurrent
                                ? "bg-forest-800 text-white font-medium"
                                : "text-forest-900 hover:bg-forest-900/5"
                                }`}
                            >
                              <div className="flex items-center gap-2.5">
                                <Icon className="h-4 w-4 shrink-0 text-forest-700" />
                                <span>{item.label}</span>
                              </div>
                              <span className="text-[11px] text-forest-900/50 font-normal">
                                {item.tag}
                              </span>
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-xl px-3.5 py-3 text-[15px] font-medium transition-colors ${isActive(link.href)
                    ? "bg-forest-900/10 text-forest-950 font-semibold"
                    : "text-forest-900 hover:bg-forest-900/5"
                    }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 flex flex-col gap-3">
            <div className="flex justify-center w-full">
              <GoogleTranslate isSolid={true} />
            </div>
            <a
              href={siteContact.whatsappBannerHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest-700 px-5 py-3.5 text-[14px] font-semibold text-white shadow-md hover:bg-forest-800"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Us
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
