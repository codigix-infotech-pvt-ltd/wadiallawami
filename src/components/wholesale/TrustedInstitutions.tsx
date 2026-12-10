import { Landmark, Building2, ShieldCheck, Award } from "lucide-react";

export default function TrustedInstitutions() {
  return (
    <section className="bg-cream-200/60 py-16 md:py-20">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center reveal-on-scroll">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-forest-800/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.16em] text-forest-700 mb-2.5">
            <Award className="h-3.5 w-3.5 text-emerald-600" />
            A Supplier Government &amp; Industry Already Trust
          </div>
          <h2 className="font-display text-[28px] font-medium leading-tight text-forest-950 md:text-[34px]">
            Trusted by Oman&apos;s Leading Institutions
          </h2>
          <p className="mt-3 text-[14.5px] leading-relaxed text-forest-900/70">
            We are proud to count the Royal Oman Police, government ministries and the Diwan of Royal Court among our long-standing customers, alongside many of Oman&apos;s largest landscaping and contracting companies. It&apos;s the kind of trust that isn&apos;t given lightly, and one we work every day to keep.
          </p>
        </div>

        <div className="mx-auto mt-10 grid max-w-4xl gap-6 sm:grid-cols-2 reveal-on-scroll delay-100">
          <div className="flex flex-col justify-between rounded-3xl bg-white p-7 border border-forest-900/10 shadow-sm transition hover:shadow-md">
            <div>
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-2xl bg-forest-800 text-cream-100 shadow-sm">
                  <Landmark className="h-5 w-5" />
                </span>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                    Government Sector
                  </span>
                  <h3 className="text-[17px] font-bold text-forest-950">
                    Institutional Clients
                  </h3>
                </div>
              </div>
              <p className="mt-4 text-[13.5px] leading-relaxed text-forest-900/80 font-medium">
                Royal Oman Police · Government Ministries · Diwan of Royal Court
              </p>
            </div>
            <div className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-emerald-700 pt-3 border-t border-forest-900/5">
              <ShieldCheck className="h-4 w-4" />
              Verified Government Vendor Status
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-3xl bg-white p-7 border border-forest-900/10 shadow-sm transition hover:shadow-md">
            <div>
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-2xl bg-emerald-700 text-white shadow-sm">
                  <Building2 className="h-5 w-5" />
                </span>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                    Commercial &amp; Private
                  </span>
                  <h3 className="text-[17px] font-bold text-forest-950">
                    Industry Clients
                  </h3>
                </div>
              </div>
              <p className="mt-4 text-[13.5px] leading-relaxed text-forest-900/80 font-medium">
                Leading landscaping companies · Contractors · Hospitality groups · Developers
              </p>
            </div>
            <div className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-emerald-700 pt-3 border-t border-forest-900/5">
              <ShieldCheck className="h-4 w-4" />
              Comprehensive BOQ Procurement Support
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
