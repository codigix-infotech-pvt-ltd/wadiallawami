import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, MessageCircle, Phone } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import { siteContact } from "@/lib/siteContact";
import { blogPosts, formatBlogDate, sortedBlogPosts } from "@/lib/blogPosts";

// TEMPLATE for posts that bevisibe sends. It has the same layout as the built-in posts (blog/[slug]); it is exported
// with the site and public/api/blog-post.php fills in the BV_* words and the <!--BV_*--> markers for each post.
// It is never shown as it is: .htaccess sends /blog/post-template/ to /blog/.
const SITE = "https://www.wadiallawami.om";

export const metadata: Metadata = {
  title: { absolute: "BEVISIBE_TITLE" },
  description: "BEVISIBE_DESC",
  robots: "BEVISIBE_ROBOTS",
  alternates: { canonical: `${SITE}/blog/BEVISIBE_SLUG/` },
  openGraph: {
    type: "article",
    title: "BEVISIBE_TITLE",
    description: "BEVISIBE_DESC",
    url: `${SITE}/blog/BEVISIBE_SLUG/`,
    siteName: "Wadi Al Lawami",
    images: [{ url: "BEVISIBE_IMAGE", width: 1200, height: 630, alt: "BEVISIBE_TITLE" }],
  },
  twitter: { card: "summary_large_image", title: "BEVISIBE_TITLE", description: "BEVISIBE_DESC", images: ["BEVISIBE_IMAGE"] },
};

// Fills a slot of the page without React comparing it: the server replaces the marker comment.
const Slot = ({ marker, as: Tag = "div", className }: { marker: string; as?: "div" | "ul"; className?: string }) => (
  <Tag className={className} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: `<!--${marker}-->` }} />
);

export default function BlogPostTemplate() {
  const recent = sortedBlogPosts().slice(0, 3);
  const categories = Array.from(new Set(blogPosts.map((p) => p.category)));
  return (
    <main className="overflow-x-hidden">
      <Header />

      <article className="bg-cream-100 pt-28 pb-16 md:pt-36 md:pb-20">
        <div className="container-page">
          <Breadcrumb tone="dark" items={[{ label: "Home", href: "/" }, { label: "Blog", href: "/blog" }, { label: "Article" }]} />

          <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-12">
            {/* Main column */}
            <div className="min-w-0">
              <Slot marker="BV_META" />

              <h1
                className="mt-4 font-display text-3xl font-medium leading-tight text-forest-950 sm:text-4xl md:text-[42px]"
                suppressHydrationWarning
                dangerouslySetInnerHTML={{ __html: "<!--BV_H1-->" }}
              />

              <Slot marker="BV_HERO" />
              <Slot marker="BV_INTRO" />
              <Slot marker="BV_SECTIONS" className="bevisibe-post mt-8 space-y-8" />

              <Link href="/blog" className="mt-10 inline-flex items-center gap-1.5 text-[13px] font-semibold text-emerald-700 hover:text-emerald-800">
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to all articles
              </Link>
            </div>

            {/* Right side panel */}
            <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
              <Slot marker="BV_TOC_CARD" />

              <div className="rounded-2xl bg-forest-900 p-5 text-white">
                <h2 className="font-display text-lg font-medium">Need help choosing?</h2>
                <p className="mt-2 text-[13.5px] leading-relaxed text-white/75">
                  Ask our team about plants, pots, soil, irrigation and tools. We can help for homes and projects.
                </p>
                <a
                  href={siteContact.whatsappSalesHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 flex items-center justify-center gap-2 rounded-full bg-emerald-500 px-5 py-2.5 text-[13.5px] font-semibold text-white transition-colors hover:bg-emerald-400"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
                <Link
                  href="/contact"
                  className="mt-2.5 flex items-center justify-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-[13.5px] font-semibold text-white transition-colors hover:bg-white/10"
                >
                  <Phone className="h-4 w-4" />
                  Contact us
                </Link>
              </div>

              <div className="rounded-2xl bg-white p-5 ring-1 ring-forest-900/10">
                <h2 className="font-display text-lg font-medium text-forest-950">Recent articles</h2>
                <div className="mt-3 space-y-3">
                <Slot as="ul" marker="BV_RECENT" className="space-y-3 empty:hidden" />
                <ul className="space-y-3">
                  {recent.map((p) => (
                    <li key={p.slug}>
                      <Link href={`/blog/${p.slug}`} className="group flex items-start gap-3">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={p.image} alt={p.imageAlt} loading="lazy" className="h-14 w-16 shrink-0 rounded-lg object-cover" />
                        <span>
                          <span className="block text-[13.5px] font-medium leading-snug text-forest-950 group-hover:text-emerald-700">{p.title}</span>
                          <span className="mt-0.5 block text-[12px] text-forest-900/55">{formatBlogDate(p.date)}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
                </div>
              </div>

              <div className="rounded-2xl bg-white p-5 ring-1 ring-forest-900/10">
                <h2 className="font-display text-lg font-medium text-forest-950">Categories</h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  <span className="rounded-full bg-emerald-700 px-3 py-1 text-[12.5px] font-medium text-white">Blog</span>
                  {categories.map((c) => (
                    <span key={c} className="rounded-full bg-cream-300/60 px-3 py-1 text-[12.5px] font-medium text-forest-900/75">{c}</span>
                  ))}
                </div>
                <Link href="/blog" className="mt-4 inline-block text-[13px] font-semibold text-emerald-700 hover:underline">
                  View all articles
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </article>

      <section className="bg-cream-100 py-16 md:py-20">
        <div className="container-page">
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-display text-3xl font-medium text-forest-950">Related articles</h2>
            <Link href="/blog" className="text-[13.5px] font-semibold text-emerald-700 hover:underline">View all</Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {recent.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="group flex flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-forest-900/10 transition-shadow hover:shadow-lg">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.image} alt={p.imageAlt} loading="lazy" className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center gap-2 text-[12px] text-forest-900/60">
                    <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 font-semibold text-emerald-800">{p.category}</span>
                    <span>{formatBlogDate(p.date)}</span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-medium leading-snug text-forest-950">{p.title}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-forest-900/70">{p.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
