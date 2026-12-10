"use client";

import Image from "next/image";
import {
  ArrowRight,
  Check,
  Upload,
  Sparkles,
  Building2,
  Phone,
  MessageCircle,
  CheckCircle2,
} from "lucide-react";
import { siteContact } from "@/lib/siteContact";
import { useEnquirySubmit } from "@/lib/useEnquirySubmit";

const capabilityPoints = [
  "Large-scale landscape developments",
  "Luxury hotels & beach resorts",
  "Commercial properties & plazas",
  "Government residential developments",
  "Public parks & government gardens",
  "Agricultural farm development",
  "Bulk specimen plant supply",
  "Commercial irrigation systems",
];

export default function ProjectQuoteCTA() {
  const { submitted, sending, error, handleSubmit, reset } = useEnquirySubmit("wholesale");

  return (
    <section id="quote" className="relative overflow-hidden bg-forest-950 py-18 md:py-24 scroll-mt-16">
      {/* Background Ambient Glows */}
      <div className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 h-96 w-96 rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />

      <div className="container-page relative z-10">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center mb-12 md:mb-16 reveal-on-scroll">
          <div className="inline-flex items-center gap-2 rounded-full bg-forest-900/90 px-4 py-1.5 backdrop-blur-md border border-white/20 mb-3 shadow-md">
            <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
            <span className="text-[11.5px] font-bold uppercase tracking-[0.18em] text-cream-100">
              Commercial BOQ Estimation
            </span>
          </div>
          <h2 className="font-display text-3xl font-medium text-white sm:text-4xl md:text-[44px] leading-tight">
            Request a Project Quotation
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-cream-100/85">
            Share your project specifications, BOQ or material request and our commercial estimation team will respond with availability, wholesale pricing and dispatch schedules.
          </p>
        </div>

        {/* Dual-Column Main Card */}
        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-stretch">
          {/* Left Column: Polished Quotation Form */}
          <div className="reveal-on-scroll">
            <div className="h-full rounded-3xl bg-white p-6 sm:p-8 md:p-10 shadow-2xl border border-forest-900/10 flex flex-col justify-between">
              {submitted ? (
                <div className="py-12 text-center my-auto">
                  <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-emerald-100 text-emerald-600">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-forest-950">
                    Quotation Request Received
                  </h3>
                  <p className="mt-2.5 max-w-md mx-auto text-sm text-forest-900/75">
                    Thank you! Our commercial estimating team will review your project parameters and respond with a formal quotation and dispatch timeline within 24 business hours.
                  </p>
                  <button
                    type="button"
                    onClick={reset}
                    className="mt-6 text-xs font-bold text-forest-700 underline hover:text-forest-900"
                  >
                    Submit another BOQ request
                  </button>
                </div>
              ) : (
                <div>
                  <div className="flex items-center justify-between border-b border-forest-900/10 pb-4 mb-6">
                    <div>
                      <h3 className="font-display text-xl font-bold text-forest-950">
                        Project Specification Form
                      </h3>
                      <p className="text-xs text-forest-900/60 mt-0.5">
                        Fill in your requirements below for wholesale pricing
                      </p>
                    </div>
                    <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800 border border-emerald-200/80">
                      24h Response
                    </span>
                  </div>

                  <form className="relative space-y-4" onSubmit={handleSubmit}>
                    <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 opacity-0" />
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field name="company" label="Company / Entity *" placeholder="Company or contractor name" required />
                      <Field name="name" label="Contact Person *" placeholder="Your full name" required />
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field name="email" label="Work Email *" placeholder="name@company.com" type="email" required />
                      <Field name="phone" label="Mobile / WhatsApp *" placeholder="+968 XXXXXXXX" required />
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-[12px] font-bold text-forest-950">
                          Project Type *
                        </label>
                        <select
                          id="project-type-select"
                          name="projectType"
                          className="w-full rounded-xl border border-forest-900/20 bg-cream-100/70 px-3.5 py-2.5 text-[13px] text-forest-950 outline-none focus:border-emerald-600 focus:bg-white transition-all cursor-pointer"
                        >
                          <option value="Landscape">Landscape</option>
                          <option value="Resort">Resort</option>
                          <option value="Government">Government</option>
                          <option value="Residential">Residential</option>
                          <option value="Infrastructure">Infrastructure</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>

                      <Field
                        name="scope"
                        label="Estimated Scope / Quantity"
                        placeholder="e.g. 150 palms, 400 planters, soil"
                      />
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-[12px] font-bold text-forest-950">
                          Required Timeline
                        </label>
                        <select name="timeline" className="w-full rounded-xl border border-forest-900/20 bg-cream-100/70 px-3.5 py-2.5 text-[13px] text-forest-950 outline-none focus:border-emerald-600 focus:bg-white transition-all cursor-pointer">
                          <option>Within 2 weeks (Immediate Stock)</option>
                          <option>Within 1 month</option>
                          <option>1–3 months (Pre-Season)</option>
                          <option>Planning / Tendering Stage</option>
                        </select>
                      </div>

                      <Field name="location" label="Site Delivery Location" placeholder="e.g. Muscat, Seeb, Salalah, Sohar" />
                    </div>

                    <div>
                      <label className="mb-1.5 block text-[12px] font-bold text-forest-950">
                        Project Details / Specifications
                      </label>
                      <textarea
                        id="project-details-input"
                        name="message"
                        rows={3}
                        placeholder="Specify palm heights, tree caliper sizes, container requirements, or delivery phases..."
                        className="w-full rounded-xl border border-forest-900/20 bg-cream-100/70 px-3.5 py-2.5 text-[13px] text-forest-950 outline-none placeholder:text-forest-900/35 focus:border-emerald-600 focus:bg-white transition-all resize-none"
                      />
                    </div>

                    {/* Upload Dropzone */}
                    <div>
                      <label className="mb-1.5 block text-[12px] font-bold text-forest-950">
                        Upload BOQ or Drawings (Optional, PDF / Excel / CAD)
                      </label>
                      <label className="flex flex-wrap items-center justify-between gap-3 rounded-xl border-2 border-dashed border-forest-900/20 px-4 py-3 bg-cream-100/50 hover:bg-cream-100 transition-colors cursor-pointer">
                        <input type="file" name="attachment" className="hidden" accept=".pdf,.xls,.xlsx,.csv,.doc,.docx,.dwg,.png,.jpg,.jpeg,.webp" />
                        <div className="flex items-center gap-2.5">
                          <span className="grid h-8 w-8 place-items-center rounded-lg bg-forest-800 text-white shadow-xs">
                            <Upload className="h-4 w-4" />
                          </span>
                          <div>
                            <p className="text-xs font-bold text-forest-950">
                              Attach BOQ, Plant List or Drawings
                            </p>
                            <p className="text-[10.5px] text-forest-900/50">
                              PDF, Excel, Word or CAD files up to 10MB
                            </p>
                          </div>
                        </div>
                        <span className="rounded-lg bg-white px-3 py-1 text-xs font-bold text-forest-800 border border-forest-900/10 shadow-xs hover:bg-cream-200">
                          Browse Files
                        </span>
                      </label>
                    </div>

                    {error && (
                  <p role="alert" className="rounded-xl bg-red-50 px-3.5 py-2.5 text-[13px] font-medium text-red-700 border border-red-200">
                    {error}
                  </p>
                )}

                    {/* Submit Button */}
                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={sending}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest-800 px-8 py-3.5 text-sm font-bold text-white shadow-xl shadow-forest-950/20 transition-all duration-200 hover:bg-forest-700 hover:scale-[1.01] active:scale-98 disabled:opacity-60 disabled:pointer-events-none"
                      >
                        <span>{sending ? "Sending..." : "Submit Project Quotation Request"}</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: High-End Showcase & Commercial Capability */}
          <div className="reveal-on-scroll delay-100 flex flex-col justify-between">
            <div className="relative h-full overflow-hidden rounded-3xl border border-white/20 bg-forest-900/80 p-6 sm:p-8 backdrop-blur-2xl shadow-2xl flex flex-col justify-between">
              {/* Background Photo with Luminous Gradient Overlay */}
              <div className="absolute inset-0 z-0">
                <Image
                  src="/images/project_luxury_resort.webp"
                  alt="Commercial landscaped luxury resort in Oman by Wadi Al Lawami"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-center transform scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/90 to-forest-950/80" />
              </div>

              {/* Content on top */}
              <div className="relative z-10 space-y-6">
                {/* Header Badge */}
                <div className="flex items-center justify-between">
                  <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/20 px-3.5 py-1 text-xs font-bold text-emerald-300 border border-emerald-400/30">
                    <Building2 className="h-3.5 w-3.5" />
                    Commercial Capability
                  </div>
                  <span className="text-[11px] font-bold text-cream-200/70">
                    Since 1987
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
                    Supplying More Than Plants.
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-cream-100/85 font-medium italic text-emerald-300">
                    Expert Supply. Lasting Landscapes.
                  </p>
                </div>

                {/* Capability Checkpoints */}
                <div className="space-y-2 pt-1">
                  {capabilityPoints.map((point) => (
                    <div
                      key={point}
                      className="flex items-center gap-2.5 rounded-xl bg-white/[0.06] p-2.5 border border-white/10 backdrop-blur-sm"
                    >
                      <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-400/40">
                        <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                      </span>
                      <span className="text-[13px] font-semibold text-white">
                        {point}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Commercial Hotline Card */}
              <div className="relative z-10 mt-8 rounded-2xl bg-forest-950/90 p-5 border border-white/20 shadow-xl backdrop-blur-md">
                <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-300 mb-2">
                  Direct Commercial Project Hotline
                </p>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm text-white font-semibold">
                  <a
                    href={`tel:${siteContact.phoneProjects.replace(/\s+/g, "")}`}
                    className="flex items-center gap-2 hover:text-emerald-300 transition-colors"
                  >
                    <span className="grid h-7 w-7 place-items-center rounded-lg bg-emerald-500/20 text-emerald-400">
                      <Phone className="h-3.5 w-3.5" />
                    </span>
                    <span>{siteContact.phoneProjects}</span>
                  </a>

                  <a
                    href={siteContact.whatsappProjectsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-4 py-1.5 text-xs font-bold text-forest-950 hover:bg-emerald-400 transition-all shadow-md"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    WhatsApp Team
                  </a>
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
      <label className="mb-1.5 block text-[12px] font-bold text-forest-950">
        {label}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-xl border border-forest-900/20 bg-cream-100/70 px-3.5 py-2.5 text-[13px] text-forest-950 outline-none placeholder:text-forest-900/35 focus:border-emerald-600 focus:bg-white transition-all"
      />
    </div>
  );
}
