"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Upload, MessageCircle, CheckCircle2 } from "lucide-react";
import { siteContact } from "@/lib/siteContact";
import { useEnquirySubmit } from "@/lib/useEnquirySubmit";

export default function AdviceCTA() {
  const { submitted, sending, error, handleSubmit, reset } = useEnquirySubmit("advice");
  const [fileName, setFileName] = useState<string | null>(null);

  return (
    <section id="advice" className="bg-forest-950">
      <div className="grid lg:grid-cols-2">
        {/* Enquiry form panel */}
        <div className="px-5 py-16 md:px-10 lg:px-14 lg:py-20">
          <h2 className="font-display text-[28px] font-medium leading-tight text-white md:text-[32px]">
            Looking for Something Specific?
          </h2>
          <p className="mt-3 max-w-md text-[14px] leading-relaxed text-cream-200/70">
            Describe what you&apos;re after, or attach a photo, and our team
            will check stock and point you in the right direction, usually
            within one working day.
          </p>

          {submitted ? (
            <div className="mt-8 max-w-xl rounded-2xl bg-white p-8 text-center shadow-xl shadow-black/20">
              <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-emerald-100 text-emerald-700">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <h3 className="font-display text-xl font-bold text-forest-950">Enquiry Received</h3>
              <p className="mt-2 text-[13.5px] text-forest-900/70">
                Thank you! Our team will check stock and get back to you, usually within one working day.
              </p>
              <button
                type="button"
                onClick={() => {
                  reset();
                  setFileName(null);
                }}
                className="mt-5 text-xs font-bold text-forest-700 underline hover:text-forest-900"
              >
                Send another enquiry
              </button>
            </div>
          ) : (
          <form
            className="relative mt-8 max-w-xl rounded-2xl bg-white p-5 shadow-xl shadow-black/20 sm:p-6"
            onSubmit={handleSubmit}
          >
            <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 opacity-0" />
            <div className="grid gap-4 sm:grid-cols-3">
              <Field name="name" label="Name *" placeholder="Your name" required />
              <Field name="phone" label="Mobile / WhatsApp *" placeholder="+968 XXXXXXXX" required />
              <Field name="email" label="Email" placeholder="you@example.com" type="email" />
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-[12px] font-medium text-forest-900/70">
                  Product or Category
                </label>
                <select name="category" className="w-full rounded-lg border border-forest-900/15 bg-cream-100 px-3 py-2.5 text-[13.5px] text-forest-900/80 outline-none focus:border-forest-600">
                  <option value="">Select an option</option>
                  <option>Plants &amp; Nursery</option>
                  <option>Pots &amp; Planters</option>
                  <option>Seeds &amp; Propagation</option>
                  <option>Soil &amp; Growing Media</option>
                  <option>Watering &amp; Irrigation</option>
                  <option>Garden Care &amp; Tools</option>
                  <option>Not sure</option>
                </select>
              </div>
              <Field name="location" label="Location" placeholder="Your location" />
            </div>

            <div className="mt-4">
              <label className="mb-1.5 block text-[12px] font-medium text-forest-900/70">
                What are you looking for? *
              </label>
              <textarea
                name="message"
                required
                rows={3}
                placeholder="Describe what you're after..."
                className="w-full rounded-lg border border-forest-900/15 bg-cream-100 px-3 py-2.5 text-[13.5px] text-forest-900/80 outline-none placeholder:text-forest-900/35 focus:border-forest-600"
              />
            </div>

            <div className="mt-4">
              <label className="mb-1.5 block text-[12px] font-medium text-forest-900/70">
                Upload a photo (optional)
              </label>
              <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-dashed border-forest-900/20 px-3 py-2.5 hover:bg-cream-100/60">
                <input
                  type="file"
                  name="attachment"
                  accept="image/*,.pdf"
                  className="hidden"
                  onChange={(e) => setFileName(e.target.files?.[0]?.name ?? null)}
                />
                <span className="inline-flex items-center gap-1.5 rounded-md bg-cream-200 px-2.5 py-1 text-[12px] font-medium text-forest-900/70">
                  <Upload className="h-3.5 w-3.5" />
                  Choose file
                </span>
                <span className="truncate text-[12px] text-forest-900/45">
                  {fileName ?? "No file chosen"}
                </span>
              </label>
            </div>

            <label className="mt-4 flex items-start gap-2 text-[12px] leading-snug text-forest-900/60">
              <input
                type="checkbox"
                required
                className="mt-0.5 h-3.5 w-3.5 rounded border-forest-900/30 accent-forest-700"
              />
              I agree to be contacted regarding my enquiry. *
            </label>

            {error && (
              <p role="alert" className="mt-4 rounded-lg bg-red-50 px-3 py-2.5 text-[13px] font-medium text-red-700 border border-red-200">
                {error}
              </p>
            )}

            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="submit"
                disabled={sending}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-forest-700 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-forest-800 disabled:opacity-60 disabled:pointer-events-none"
              >
                {sending ? "Sending..." : "Send Enquiry"}
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href={siteContact.whatsappHomeHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-forest-900/20 px-6 py-3 text-sm font-semibold text-forest-900/80 transition-colors hover:bg-forest-900/5"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Us Directly
              </a>
            </div>
          </form>
          )}
        </div>

        {/* Trade & projects teaser panel */}
        <div className="relative overflow-hidden px-5 py-16 md:px-10 lg:px-14 lg:py-20">
          <div className="absolute inset-0 bg-gradient-to-br from-navy-800 via-navy-900 to-[#0b141c]" />
          <svg
            className="absolute inset-0 h-full w-full opacity-20"
            viewBox="0 0 600 500"
            preserveAspectRatio="xMidYMid slice"
          >
            {Array.from({ length: 8 }).map((_, i) => (
              <rect
                key={i}
                x={20 + i * 75}
                y={300}
                width="14"
                height={140 + (i % 4) * 18}
                rx="7"
                fill="#050a10"
                opacity="0.55"
              />
            ))}
          </svg>
          <div className="absolute inset-0 bg-gradient-to-t from-navy-900/70 via-navy-900/10 to-transparent" />

          <div className="relative flex h-full max-w-md flex-col justify-center">
            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-cream-200/60">
              For Business &amp; Projects
            </p>
            <h2 className="mt-3 font-display text-[28px] font-medium leading-tight text-white md:text-[32px]">
              Landscaping a Project, Not Just a Garden?
            </h2>
            <p className="mt-3 text-[14px] leading-relaxed text-cream-200/70">
              We supply landscapers, contractors, hospitality projects and
              government tenders with plants, growing media and irrigation
              at volume, with dedicated project support from enquiry to
              delivery.
            </p>

            <div className="mt-8">
              <Link
                href="/wholesale"
                className="inline-flex items-center gap-2 rounded-full bg-forest-700 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-forest-600"
              >
                Wholesale &amp; Project Supply
                <ArrowRight className="h-4 w-4" />
              </Link>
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
      <label className="mb-1.5 block text-[12px] font-medium text-forest-900/70">
        {label}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-lg border border-forest-900/15 bg-cream-100 px-3 py-2.5 text-[13.5px] text-forest-900/80 outline-none placeholder:text-forest-900/35 focus:border-forest-600"
      />
    </div>
  );
}
