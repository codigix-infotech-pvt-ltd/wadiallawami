import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";

// TEMPLATE for posts that bevisibe sends. It is exported with the site, and public/api/blog-post.php fills it in
// for every /blog/<slug>/ that is not a built-in post (the BEVISIBE_* words and the comment below are replaced).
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

export default function BlogPostTemplate() {
  return (
    <main className="overflow-x-hidden">
      <Header />
      <article className="bg-cream-100 pt-28 pb-16 md:pt-36 md:pb-20">
        <div className="container-page">
          <Breadcrumb tone="dark" items={[{ label: "Home", href: "/" }, { label: "Blog", href: "/blog" }, { label: "Article" }]} />
          <div className="mt-8 mx-auto max-w-3xl">
            <div
              className="bevisibe-post"
              suppressHydrationWarning
              dangerouslySetInnerHTML={{ __html: "<!--BEVISIBE_POST-->" }}
            />
            <Link
              href="/blog"
              className="mt-10 inline-flex items-center gap-1.5 text-[13px] font-semibold text-emerald-700 hover:text-emerald-800"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to all articles
            </Link>
          </div>
        </div>
      </article>
      <Footer />
    </main>
  );
}
