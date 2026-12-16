import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import ExtraBlogPosts from "@/components/ExtraBlogPosts";
import { formatBlogDate, sortedBlogPosts } from "@/lib/blogPosts";

const title = "Blog | Gardening Tips & Plant Guides | Wadi Al Lawami";
const description =
  "Gardening tips, plant care guides and garden supply advice for homes, landscapers and projects in Oman, from the team at Wadi Al Lawami.";
const pageUrl = "https://www.wadiallawami.om/blog/";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  robots: { index: true, follow: true },
  alternates: { canonical: pageUrl },
  openGraph: {
    type: "website",
    title,
    description,
    url: pageUrl,
    siteName: "Wadi Al Lawami",
    images: [{ url: "/images/hero_oman_garden.webp", width: 1200, height: 630, alt: "Wadi Al Lawami blog" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/images/hero_oman_garden.webp"] },
};

export default function BlogPage() {
  const posts = sortedBlogPosts();
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: title,
        description,
        isPartOf: { "@id": "https://www.wadiallawami.om/#website" },
        inLanguage: "en",
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.wadiallawami.om/" },
          { "@type": "ListItem", position: 2, name: "Blog", item: pageUrl },
        ],
      },
    ],
  };

  return (
    <main className="overflow-x-hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Header />

      <section className="bg-cream-100 pt-28 pb-16 md:pt-36 md:pb-24">
        <div className="container-page">
          <Breadcrumb tone="dark" items={[{ label: "Home", href: "/" }, { label: "Blog" }]} />
          <h1 className="mt-5 font-display text-3xl font-medium text-forest-950 sm:text-4xl md:text-[44px]">
            Gardening Tips &amp; Plant Guides
          </h1>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-forest-900/70">
            Practical advice on plants, soil, watering and garden supplies for Oman&apos;s climate.
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <ExtraBlogPosts />
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-forest-900/10 transition-shadow hover:shadow-lg"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={post.image}
                  alt={post.imageAlt}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center gap-2 text-[12px] text-forest-900/60">
                    <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 font-semibold text-emerald-800">
                      {post.category}
                    </span>
                    <span>{formatBlogDate(post.date)}</span>
                  </div>
                  <h2 className="mt-3 font-display text-xl font-medium leading-snug text-forest-950">
                    {post.title}
                  </h2>
                  <p className="mt-2 text-[14px] leading-relaxed text-forest-900/70">{post.excerpt}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 pt-1 text-[13px] font-semibold text-emerald-700">
                    Read article
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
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
