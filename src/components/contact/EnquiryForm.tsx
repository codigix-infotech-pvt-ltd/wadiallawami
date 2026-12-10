"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, Upload, Phone, MessageCircle, Mail, Clock, CheckCircle2, ShieldCheck, Sparkles } from "lucide-react";
import { siteContact } from "@/lib/siteContact";
import { useEnquirySubmit } from "@/lib/useEnquirySubmit";

const reachItems = [
  {
    label: "Main Office Line",
    value: siteContact.phoneMain,
    sub: "Direct general & corporate switchboard",
    href: `tel:${siteContact.phoneMain.replace(/\s+/g, "")}`,
    icon: Phone,
  },
  {
    label: "Retail & Nursery WhatsApp",
    value: siteContact.phoneSales,
    sub: "Instant stock, photo requests & pricing",
    href: siteContact.whatsappSalesHref,
    icon: MessageCircle,
  },
  {
    label: "Projects & Wholesale WhatsApp",
    value: siteContact.phoneProjects,
    sub: "BOQ submittals & commercial contractor desk",
    href: siteContact.whatsappProjectsHref,
    icon: MessageCircle,
  },
  {
    label: "Official Email Desk",
    value: siteContact.email,
    sub: `Secondary: ${siteContact.emailSecondary}`,
    href: `mailto:${siteContact.email}`,
    icon: Mail,
  },
  {
    label: "Operating Timings",
    value: "Monday to Sunday: 7:00 AM – 9:00 PM",
    sub: "Open 7 days a week",
    icon: Clock,
  },
];

export default function EnquiryForm() {
  const { submitted, sending, error, handleSubmit, reset } = useEnquirySubmit("contact");
  const [fileName, setFileName] = useState<string | null>(null);

  return (
    <section id="enquiry" className="relative overflow-hidden bg-cream-100 py-16 md:py-24 border-b border-forest-900/5">
      <div className="container-page relative grid gap-8 lg:grid-cols-[1.3fr_0.85fr_0.55fr]">
        
        {/* Left Column: Form */}
        <div className="reveal-on-scroll">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-forest-100/80 px-3.5 py-1 text-[11.5px] font-bold uppercase tracking-[0.16em] text-forest-800">
            Direct Message
          </span>
          <h2 className="mt-3 font-display text-2xl font-medium text-forest-950 sm:text-3xl md:text-[34px]">
            Send an Enquiry / BOQ
          </h2>
          <p className="mt-2 text-[14.5px] text-forest-900/70">
            Tell us about your requirements, villa project, or commercial supply needs. Our horticultural team responds within 24 hours.
          </p>

          <div className="mt-6 rounded-3xl bg-white p-6 sm:p-8 border border-forest-900/10 shadow-lg">
            {submitted ? (
              <div className="py-12 text-center">
                <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-emerald-100 text-emerald-700">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-medium text-forest-950">
                  Thank You for Reaching Out
                </h3>
                <p className="mt-2 text-[14.5px] text-forest-900/70 max-w-md mx-auto">
                  Your enquiry has been received. Our horticultural specialist will review your details and contact you shortly.
                </p>
                <button
                  onClick={() => { reset(); setFileName(null); }}
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-forest-700 px-6 py-2.5 text-xs font-semibold text-white hover:bg-forest-800"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="relative space-y-4">
                <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 opacity-0" />
                <div className="grid gap-4 sm:grid-cols-3">
                  <Field name="name" label="Full Name" placeholder="e.g. Salem Al Harthy" required />
                  <Field name="phone" label="Mobile / WhatsApp" placeholder="+968 9XXXXXXX" required />
                  <Field name="email" label="Email Address" placeholder="name@domain.om" type="email" required />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-[12px] font-semibold text-forest-900/80">
                      Enquiry Category *
                    </label>
                    <select
                      name="category"
                      required
                      className="w-full rounded-xl border border-forest-900/15 bg-cream-50 px-3.5 py-2.5 text-[13.5px] text-forest-950 outline-none transition-colors focus:border-forest-600 focus:bg-white"
                    >
                      <option value="">Select an option</option>
                      <option value="Plants &amp; Specimen Trees (Retail / Villa)">Plants &amp; Specimen Trees (Retail / Villa)</option>
                      <option value="Wholesale &amp; Commercial Project BOQ">Wholesale &amp; Commercial Project BOQ</option>
                      <option value="Potting Soil, Peat Moss &amp; Fertilizers">Potting Soil, Peat Moss &amp; Fertilizers</option>
                      <option value="Pots, Planters &amp; Garden Hardware">Pots, Planters &amp; Garden Hardware</option>
                      <option value="Horticultural Site Consultation">Horticultural Site Consultation</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-[12px] font-semibold text-forest-900/80">
                      Preferred Facility
                    </label>
                    <select
                      name="facility"
                      className="w-full rounded-xl border border-forest-900/15 bg-cream-50 px-3.5 py-2.5 text-[13.5px] text-forest-950 outline-none transition-colors focus:border-forest-600 focus:bg-white"
                    >
                      <option value="Seeb - Agroservice and Retail Centre">Seeb - Agroservice and Retail Centre</option>
                      <option value="Mabelah - Retail Garden Centre">Mabelah - Retail Garden Centre</option>
                      <option value="Halban - Central Warehouse and Nursery">Halban - Central Warehouse and Nursery</option>
                      <option value="Fleet Delivery to My Site">Fleet Delivery to My Site</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-[12px] font-semibold text-forest-900/80">
                    Your Message / Plant List / Site Details *
                  </label>
                  <textarea
                    name="message"
                    rows={3}
                    required
                    placeholder="Describe plant species, quantities, pot sizes, or villa landscape requirements..."
                    className="w-full rounded-xl border border-forest-900/15 bg-cream-50 px-3.5 py-2.5 text-[13.5px] text-forest-950 outline-none transition-colors placeholder:text-forest-900/35 focus:border-forest-600 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-[12px] font-semibold text-forest-900/80">
                    Attach BOQ / Site Photo (Optional)
                  </label>
                  <label className="flex cursor-pointer flex-wrap items-center gap-3 rounded-xl border border-dashed border-forest-900/25 bg-cream-50/70 p-3 transition-colors hover:bg-cream-100/70">
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-forest-700 px-3 py-1.5 text-[12px] font-semibold text-white shadow-sm">
                      <Upload className="h-3.5 w-3.5" />
                      Browse Files
                    </span>
                    <span className="text-[12.5px] text-forest-900/60">
                      {fileName || "PDF, Excel BOQ, PNG, JPG up to 10MB"}
                    </span>
                    <input
                      type="file"
                      name="attachment"
                      accept=".pdf,.xls,.xlsx,.csv,.doc,.docx,.dwg,.png,.jpg,.jpeg,.webp"
                      className="hidden"
                      onChange={(e) => {
                        if (e.target.files && e.target.files[0]) {
                          setFileName(e.target.files[0].name);
                        }
                      }}
                    />
                  </label>
                </div>

                {error && (
                  <p role="alert" className="rounded-xl bg-red-50 px-3.5 py-2.5 text-[13px] font-medium text-red-700 border border-red-200">
                    {error}
                  </p>
                )}

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <label className="flex items-center gap-2 text-[12px] text-forest-900/70 cursor-pointer">
                    <input
                      type="checkbox"
                      required
                      defaultChecked
                      className="h-4 w-4 rounded border-forest-900/30 accent-forest-700"
                    />
                    <span>I confirm my contact info is correct for WhatsApp/call follow-up.</span>
                  </label>

                  <button
                    type="submit"
                    disabled={sending}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-forest-700 px-7 py-3 text-[13.5px] font-semibold text-white shadow-md transition-all hover:bg-forest-800 hover:scale-[1.02] active:scale-95 shrink-0 disabled:opacity-60 disabled:pointer-events-none"
                  >
                    <span>{sending ? "Sending..." : "Submit Enquiry"}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Center Column: Verified Contact Info */}
        <div className="reveal-on-scroll delay-100 flex flex-col justify-between rounded-3xl bg-cream-200/60 p-6 sm:p-7 border border-forest-900/10">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-forest-800 px-2.5 py-0.5 text-[10.5px] font-bold text-cream-100">
              Verified Contacts
            </span>
            <h3 className="mt-3 font-display text-xl sm:text-2xl font-medium text-forest-950">
              Direct Channels
            </h3>
            <p className="mt-1 text-[13px] text-forest-900/65">
              Connect immediately with our team via call, WhatsApp or email.
            </p>

            <div className="mt-6 space-y-4">
              {reachItems.map((item) => (
                <div key={item.label} className="group flex items-start gap-3 rounded-xl p-2 transition-colors hover:bg-white/60">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-forest-700 text-cream-100 shadow-sm transition-transform group-hover:scale-105">
                    <item.icon className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h4 className="text-[12px] font-semibold text-forest-950/75 uppercase tracking-wide">{item.label}</h4>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.href.startsWith("http") ? "_blank" : undefined}
                        rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="block text-[13.5px] font-bold text-forest-950 hover:text-forest-700 transition-colors truncate"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-[13.5px] font-bold text-forest-950">{item.value}</p>
                    )}
                    <p className="text-[11.5px] text-forest-900/60">{item.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-forest-900/10 flex items-center gap-2 text-[12px] text-forest-900/70">
            <ShieldCheck className="h-4 w-4 text-forest-700 shrink-0" />
            <span>CR: Registered horticultural enterprise in the Sultanate of Oman.</span>
          </div>
        </div>

        {/* Right Column: Visual Photo Card */}
        <div className="relative hidden overflow-hidden rounded-3xl lg:block border border-forest-900/15 bg-forest-950 shadow-md">
          <Image
            src="/images/space_villa_garden.webp"
            alt="Wadi Al Lawami acclimatized villa landscape in Oman"
            fill
            sizes="30vw"
            className="object-cover object-center transform scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/40 to-transparent" />
          
          <div className="absolute top-5 left-5 right-5">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-forest-950/80 px-3 py-1 text-[11px] font-bold text-emerald-300 backdrop-blur-md border border-white/20">
              <Sparkles className="h-3 w-3" />
              <span>Oman&apos;s Greening Partner</span>
            </div>
          </div>

          <div className="absolute bottom-6 left-6 right-6 text-white">
            <p className="text-xs uppercase font-bold tracking-widest text-emerald-300 mb-1">Since 1987</p>
            <p className="script-text text-2xl leading-tight text-cream-100 drop-shadow-md">
              Bigger.
              <br />
              Greener.
              <br />
              Together.
            </p>
            <p className="mt-3 text-[12.5px] leading-relaxed text-cream-200/80 border-t border-white/15 pt-3">
              Supplying Oman&apos;s iconic landscapes, resorts, and private gardens with acclimatized botanical excellence.
            </p>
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
        {label} {required && <span className="text-amber-600">*</span>}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-xl border border-forest-900/15 bg-cream-50 px-3.5 py-2.5 text-[13.5px] text-forest-950 outline-none transition-colors placeholder:text-forest-900/35 focus:border-forest-600 focus:bg-white"
      />
    </div>
  );
}

