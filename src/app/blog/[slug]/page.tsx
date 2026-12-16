import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import FAQSection from "@/components/FAQSection";
import { siteContact } from "@/lib/siteContact";
import {
  blogPosts,
  formatBlogDate,
  getBlogPost,
  relatedBlogPosts,
  slugifyHeading,
  sortedBlogPosts,
} from "@/lib/blogPosts";

const SITE = "https://www.wadiallawami.om";

export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  const url = `${SITE}/blog/${post.slug}/`;
  const title = `${post.title} | Wadi Al Lawami`;
  return {
    title: { absolute: title },
    description: post.excerpt,
    robots: { index: true, follow: true },
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title,
      description: post.excerpt,
      url,
      siteName: "Wadi Al Lawami",
      publishedTime: post.date,
      images: [{ url: post.image, width: 1200, height: 630, alt: post.imageAlt }],
    },
    twitter: { card: "summary_large_image", title, description: post.excerpt, images: [post.image] },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const url = `${SITE}/blog/${post.slug}/`;
  const related = relatedBlogPosts(post.slug, 3);
  const recent = sortedBlogPosts().filter((p) => p.slug !== post.slug).slice(0, 3);
  const categories = Array.from(new Set(blogPosts.map((p) => p.category)));

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: post.title,
        description: post.excerpt,
        image: `${SITE}${post.image}`,
        datePublished: post.date,
        dateModified: post.date,
        mainEntityOfPage: url,
        inLanguage: "en",
        author: { "@id": `${SITE}/#organization` },
        publisher: { "@id": `${SITE}/#organization` },
        isPartOf: { "@id": `${SITE}/#website` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE}/blog/` },
          { "@type": "ListItem", position: 3, name: post.title, item: url },
        ],
      },
    ],
  };

  return (
    <main className="overflow-x-hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Header />

      <article className="bg-cream-100 pt-28 pb-16 md:pt-36 md:pb-20">
        <div className="container-page">
          <Breadcrumb
            tone="dark"
            items={[{ label: "Home", href: "/" }, { label: "Blog", href: "/blog" }, { label: post.title }]}
          />

          <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-12">
            {/* Main column */}
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-[12.5px] text-forest-900/60">
                <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 font-semibold text-emerald-800">
                  {post.category}
                </span>
                <time dateTime={post.date}>{formatBlogDate(post.date)}</time>
                <span aria-hidden="true">·</span>
                <span>{post.readMinutes} min read</span>
              </div>

              <h1 className="mt-4 font-display text-3xl font-medium leading-tight text-forest-950 sm:text-4xl md:text-[42px]">
                {post.title}
              </h1>

              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={post.image}
                alt={post.imageAlt}
                className="mt-8 aspect-[16/9] w-full rounded-2xl object-cover"
              />

              <p className="mt-8 text-[17px] leading-relaxed text-forest-900/85">{post.intro}</p>

              <div className="mt-8 space-y-8">
                {post.sections.map((s) => (
                  <section key={s.heading} id={slugifyHeading(s.heading)} className="scroll-mt-28">
                    <h2 className="font-display text-2xl font-medium text-forest-950">{s.heading}</h2>
                    <div className="mt-3 space-y-3 text-[15.5px] leading-relaxed text-forest-900/80">
                      {s.paragraphs?.map((p) => <p key={p}>{p}</p>)}
                      {s.bullets && (
                        <ul className="space-y-2">
                          {s.bullets.map((b) => (
                            <li key={b} className="flex items-start gap-2.5">
                              <span className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </section>
                ))}
              </div>

              {post.cta && (
                <Link
                  href={post.cta.href}
                  className="mt-10 inline-flex items-center gap-2 rounded-full bg-forest-900 px-6 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-forest-800"
                >
                  {post.cta.label}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}
            </div>

            {/* Right side panel */}
            <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
              <div className="rounded-2xl bg-white p-5 ring-1 ring-forest-900/10">
                <h2 className="font-display text-lg font-medium text-forest-950">In this article</h2>
                <ul className="mt-3 space-y-2 text-[14px]">
                  {post.sections.map((s) => (
                    <li key={s.heading}>
                      <a
                        href={`#${slugifyHeading(s.heading)}`}
                        className="text-forest-900/75 transition-colors hover:text-emerald-700"
                      >
                        {s.heading}
                      </a>
                    </li>
                  ))}
                  {post.faqs && (
                    <li>
                      <a href="#faqs" className="text-forest-900/75 transition-colors hover:text-emerald-700">
                        FAQs
                      </a>
                    </li>
                  )}
                </ul>
              </div>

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
                <ul className="mt-3 space-y-3">
                  {recent.map((p) => (
                    <li key={p.slug}>
                      <Link href={`/blog/${p.slug}`} className="group flex items-start gap-3">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={p.image}
                          alt={p.imageAlt}
                          loading="lazy"
                          className="h-14 w-16 shrink-0 rounded-lg object-cover"
                        />
                        <span>
                          <span className="block text-[13.5px] font-medium leading-snug text-forest-950 group-hover:text-emerald-700">
                            {p.title}
                          </span>
                          <span className="mt-0.5 block text-[12px] text-forest-900/55">
                            {formatBlogDate(p.date)}
                          </span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-white p-5 ring-1 ring-forest-900/10">
                <h2 className="font-display text-lg font-medium text-forest-950">Categories</h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {categories.map((c) => (
                    <span
                      key={c}
                      className={`rounded-full px-3 py-1 text-[12.5px] font-medium ${
                        c === post.category ? "bg-emerald-700 text-white" : "bg-cream-300/60 text-forest-900/75"
                      }`}
                    >
                      {c}
                    </span>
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

      {post.faqs && (
        <div id="faqs" className="scroll-mt-20">
          <FAQSection
            faqs={post.faqs}
            eyebrow="FAQs"
            heading={`Questions about ${post.category.toLowerCase()}`}
            withSchema
          />
        </div>
      )}

      {related.length > 0 && (
        <section className="bg-cream-100 py-16 md:py-20">
          <div className="container-page">
            <div className="flex items-end justify-between gap-4">
              <h2 className="font-display text-3xl font-medium text-forest-950">Related articles</h2>
              <Link href="/blog" className="text-[13.5px] font-semibold text-emerald-700 hover:underline">
                View all
              </Link>
            </div>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <Link
                  key={p.slug}
                  href={`/blog/${p.slug}`}
                  className="group flex flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-forest-900/10 transition-shadow hover:shadow-lg"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.image}
                    alt={p.imageAlt}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center gap-2 text-[12px] text-forest-900/60">
                      <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 font-semibold text-emerald-800">
                        {p.category}
                      </span>
                      <span>{formatBlogDate(p.date)}</span>
                    </div>
                    <h3 className="mt-3 font-display text-xl font-medium leading-snug text-forest-950">
                      {p.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-forest-900/70">{p.excerpt}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </main>
  );
}
