"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Upload,
  MessageCircle,
  Sparkles,
  CheckCircle2,
  MapPin,
  Clock,
  Phone,
  X,
  FileText,
} from "lucide-react";
import { siteContact } from "@/lib/siteContact";
import { useEnquirySubmit } from "@/lib/useEnquirySubmit";

export default function NurseryEnquiryForm() {
  const [selectedCategory, setSelectedCategory] = useState("Palms");
  const { submitted, sending, error, handleSubmit, reset } = useEnquirySubmit("nursery");
  const [fileName, setFileName] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFileName(e.target.files[0].name);
    }
  };

  return (
    <section id="enquiry" className="relative overflow-hidden bg-[#07170e] py-16 sm:py-20 md:py-24 scroll-mt-16 border-t border-forest-900/40">
      {/* Ambient Botanical Glows */}
      <div className="absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-emerald-500/10 blur-[130px] pointer-events-none" />
      <div className="absolute -bottom-32 right-1/4 h-96 w-96 rounded-full bg-amber-500/5 blur-[130px] pointer-events-none" />

      <div className="container-page relative z-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch xl:gap-12">
          
          {/* Left Column: Nursery Stock Enquiry Form */}
          <div className="reveal-on-scroll lg:col-span-7 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 px-3.5 py-1.5 text-xs font-bold text-emerald-300 border border-emerald-400/30 mb-3 w-fit shadow-sm">
              <Sparkles className="h-3.5 w-3.5" />
              <span>NURSERY STOCK CONFIRMATION</span>
            </div>
            
            <h2 className="font-display text-3xl font-medium leading-tight text-white sm:text-4xl md:text-[38px] tracking-tight">
              Check What’s in Stock Today.
            </h2>
            <p className="mt-3 max-w-xl text-[14.5px] leading-relaxed text-cream-200/80">
              Tell us which plants or quantities you’re after, or attach a photo of your space. Our horticulturists will verify our current ready-to-dispatch nursery stock before you visit.
            </p>

            <form
              onSubmit={handleSubmit}
              className="relative mt-8 rounded-3xl bg-cream-50/95 sm:bg-white/95 backdrop-blur-xl p-6 sm:p-8 md:p-9 shadow-2xl shadow-black/40 border border-white/50 ring-1 ring-emerald-950/10"
            >
              <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 opacity-0" />
              {submitted ? (
                <div className="py-10 text-center">
                  <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-emerald-100 text-emerald-700 shadow-inner">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-forest-950">
                    Enquiry Received
                  </h3>
                  <p className="mt-2.5 max-w-md mx-auto text-[14px] leading-relaxed text-forest-900/70">
                    Thank you! Our on-site horticulturists will check our current propagation batches and get back to you with sizes, photos, and availability.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      reset();
                      setFileName(null);
                    }}
                    className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-forest-700 underline hover:text-forest-900 transition-colors"
                  >
                    Submit another stock inquiry
                  </button>
                </div>
              ) : (
                <>
                  <div className="grid gap-4 sm:grid-cols-3">
                    <Field name="name" label="Full Name *" placeholder="Your name" required />
                    <Field name="phone" label="Mobile / WhatsApp *" placeholder="+968 XXXXXXXX" required />
                    <Field name="email" label="Email Address" placeholder="you@example.com" type="email" />
                  </div>

                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-[12px] font-semibold text-forest-900/80">
                        Product or Category *
                      </label>
                      <select
                        id="nursery-category-select"
                        name="category"
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="w-full rounded-xl border border-forest-900/15 bg-cream-100/70 px-3.5 py-2.5 text-[13.5px] font-medium text-forest-950 outline-none transition-colors focus:border-forest-700 focus:bg-white focus:ring-2 focus:ring-forest-600/10"
                      >
                        <option value="Palms">Palms &amp; Specimen Trees</option>
                        <option value="Ornamental Plants">Ornamental Plants</option>
                        <option value="Indoor Plants">Indoor Plants</option>
                        <option value="Flowering Plants">Flowering Plants &amp; Bougainvillea</option>
                        <option value="Fruit Plants">Fruit &amp; Citrus Plants</option>
                        <option value="Shrubs & Groundcovers">Shrubs &amp; Groundcovers</option>
                        <option value="Seasonal Plants">Seasonal Bedding Plants</option>
                        <option value="Pots & Planters">Pots &amp; Planters</option>
                        <option value="Soil & Media">Soil &amp; Growing Media</option>
                        <option value="Irrigation">Watering &amp; Irrigation</option>
                        <option value="Multiple Categories">Multiple Categories / Full Landscape</option>
                      </select>
                    </div>
                    <Field name="location" label="Delivery Location / Region" placeholder="e.g. Seeb, Muscat, Sohar, Nizwa" />
                  </div>

                  <div className="mt-4">
                    <label className="mb-1.5 block text-[12px] font-semibold text-forest-900/80">
                      What are you looking for? *
                    </label>
                    <textarea
                      name="message"
                      rows={3}
                      required
                      placeholder="Specify species, desired heights, stem caliper, pot sizes or estimated quantities..."
                      className="w-full rounded-xl border border-forest-900/15 bg-cream-100/70 px-3.5 py-2.5 text-[13.5px] text-forest-950 outline-none transition-colors placeholder:text-forest-900/40 focus:border-forest-700 focus:bg-white focus:ring-2 focus:ring-forest-600/10"
                    />
                  </div>

                  <div className="mt-4">
                    <label className="mb-1.5 block text-[12px] font-semibold text-forest-900/80">
                      Upload a photo of your space or target plant (optional)
                    </label>
                    
                    <input
                      ref={fileInputRef}
                      id="nursery-attachment"
                      type="file"
                      name="attachment"
                      className="hidden"
                      accept="image/*"
                      onChange={handleFileChange}
                    />
                    {fileName ? (
                      <div className="flex items-center justify-between rounded-xl border border-emerald-600/30 bg-emerald-50/60 px-3.5 py-2.5">
                        <div className="flex items-center gap-2 overflow-hidden text-forest-900">
                          <FileText className="h-4 w-4 shrink-0 text-emerald-700" />
                          <span className="truncate text-xs font-medium">{fileName}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            if (fileInputRef.current) fileInputRef.current.value = "";
                            setFileName(null);
                          }}
                          className="rounded-md p-1 text-forest-900/60 hover:bg-emerald-100 hover:text-forest-950 transition-colors"
                          aria-label="Remove uploaded file"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    ) : (
                      <label
                        htmlFor="nursery-attachment"
                        className="flex items-center gap-3 rounded-xl border border-dashed border-forest-900/25 bg-cream-100/50 px-3.5 py-2.5 cursor-pointer hover:bg-cream-100 transition-colors group"
                      >
                        <span className="inline-flex items-center gap-1.5 rounded-lg bg-cream-200/80 px-2.5 py-1 text-[12px] font-semibold text-forest-900 group-hover:bg-cream-300 transition-colors">
                          <Upload className="h-3.5 w-3.5 text-forest-700" />
                          Choose file
                        </span>
                        <span className="text-[12px] text-forest-900/60">
                          Attach a photo of your garden or inspiration
                        </span>
                      </label>
                    )}
                  </div>

                  <label className="mt-4 flex items-start gap-2 text-[12px] leading-snug text-forest-900/75 cursor-pointer">
                    <input
                      type="checkbox"
                      required
                      defaultChecked
                      className="mt-0.5 h-3.5 w-3.5 rounded border-forest-900/30 accent-forest-700"
                    />
                    <span>I agree to be contacted regarding my plant availability and quotation enquiry. *</span>
                  </label>

                  {error && (
                    <p role="alert" className="mt-4 rounded-xl bg-red-50 px-3.5 py-2.5 text-[13px] font-medium text-red-700 border border-red-200">
                      {error}
                    </p>
                  )}

                  <div className="mt-6 flex flex-wrap items-center gap-3.5">
                    <button
                      type="submit"
                      disabled={sending}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-forest-800 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-forest-950/20 transition-all duration-200 hover:bg-forest-700 hover:scale-[1.01] active:scale-95 disabled:opacity-60 disabled:pointer-events-none"
                    >
                      {sending ? "Sending..." : "Send Stock Enquiry"}
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <a
                      href={siteContact.whatsappSalesHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-forest-900/15 bg-forest-100/80 px-6 py-3.5 text-sm font-bold text-forest-900 transition-all duration-200 hover:bg-forest-200 hover:text-forest-950"
                    >
                      <MessageCircle className="h-4 w-4 text-emerald-700" />
                      WhatsApp Directly
                    </a>
                  </div>
                </>
              )}
            </form>
          </div>

          {/* Right Column: Cohesive Botanical Facility Showcase */}
          <div className="reveal-on-scroll delay-100 lg:col-span-5 flex flex-col">
            <div className="relative h-full overflow-hidden rounded-3xl bg-gradient-to-b from-forest-900/80 via-forest-950 to-[#041108] p-7 sm:p-9 border border-emerald-500/25 shadow-2xl backdrop-blur-xl flex flex-col justify-between group">
              
              {/* Facility Preview Card */}
              <div>
                <div className="relative h-48 w-full overflow-hidden rounded-2xl border border-white/10 shadow-lg mb-6 group/img">
                  <Image
                    src="/images/location_seeb_clean.jpg"
                    alt="Wadi Al Lawami Seeb propagation and retail centre"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover transition-transform duration-700 group-hover/img:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/30 to-transparent" />
                  
                  <div className="absolute top-3 left-3">
                    <span className="rounded-full bg-forest-950/85 backdrop-blur-md px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-300 border border-emerald-400/30 shadow-sm">
                      Seeb Facility
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11.5px] text-cream-100 font-medium drop-shadow">
                    <span className="flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-emerald-400" />
                      Muscat Governorate
                    </span>
                    <span className="rounded-full bg-emerald-500/30 backdrop-blur-sm px-2.5 py-0.5 text-emerald-200 border border-emerald-400/20">
                      Open 7 Days
                    </span>
                  </div>
                </div>

                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-emerald-300 mb-2.5 border border-white/10">
                  Direct Nursery Dispatch
                </div>

                <h3 className="font-display text-2xl font-bold text-white sm:text-[26px] leading-tight">
                  Visiting the Nursery?
                </h3>
                <p className="mt-2.5 text-[14px] leading-relaxed text-cream-200/75">
                  Our main propagation and hardening facilities in Seeb are open to homeowners, landscape architects, and estate managers.
                </p>

                {/* Key Benefits List */}
                <div className="mt-6 space-y-3.5 text-[13px] text-cream-100">
                  <div className="flex items-start gap-3 rounded-xl bg-white/[0.04] p-3 border border-white/5 transition-colors hover:bg-white/[0.07]">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-white font-semibold">On-Site Horticulturists</strong>
                      <span className="text-[12px] text-cream-200/70 leading-snug">Inspect root vigor and get tailored advice on planting depth and irrigation.</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 rounded-xl bg-white/[0.04] p-3 border border-white/5 transition-colors hover:bg-white/[0.07]">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-white font-semibold">Immediate Loading Assistance</strong>
                      <span className="text-[12px] text-cream-200/70 leading-snug">Drive-in truck loading or scheduled temperature-controlled delivery.</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 rounded-xl bg-white/[0.04] p-3 border border-white/5 transition-colors hover:bg-white/[0.07]">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-white font-semibold">Direct Wholesale &amp; Retail Pricing</strong>
                      <span className="text-[12px] text-cream-200/70 leading-snug">Fair direct-from-grower pricing with VAT invoicing for projects and homeowners.</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Quick-Info Bar */}
              <div className="mt-8 pt-6 border-t border-white/10 space-y-4">
                <div className="flex flex-col gap-2 text-[12.5px] text-cream-200/80">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-emerald-400 shrink-0" />
                    <span>Monday to Sunday: <strong className="text-white">7:00 AM – 9:00 PM</strong></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-emerald-400 shrink-0" />
                    <span>Nursery Hotline: <a href="tel:+96899330117" className="text-white hover:text-emerald-300 font-semibold underline underline-offset-2 transition-colors">+968 99330117</a></span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href="https://maps.app.goo.gl/LgEYmCJgcrUfjN866"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-emerald-500/20 px-4 py-2 text-xs font-bold uppercase tracking-wider text-emerald-300 border border-emerald-400/40 hover:bg-emerald-500 hover:text-forest-950 transition-all duration-200 shadow-sm"
                  >
                    <MapPin className="h-3.5 w-3.5" />
                    <span>Google Maps Directions</span>
                  </a>

                  <Link
                    href="/contact#locations"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-cream-200/70 hover:text-white transition-colors"
                  >
                    <span>All Locations</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

function Field({
  name,
  label,
  placeholder,
  type = "text",
  required = false,
}: {
  name: string;
  label: string;
  placeholder: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-[12px] font-semibold text-forest-900/80">
        {label}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-xl border border-forest-900/15 bg-cream-100/70 px-3.5 py-2.5 text-[13.5px] text-forest-950 outline-none transition-colors placeholder:text-forest-900/40 focus:border-forest-700 focus:bg-white focus:ring-2 focus:ring-forest-600/10"
      />
    </div>
  );
}
