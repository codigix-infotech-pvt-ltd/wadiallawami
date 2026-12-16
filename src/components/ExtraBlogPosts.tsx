"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { formatBlogDate } from "@/lib/blogPosts";

interface SentPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  image: string;
}

// Cards for the posts bevisibe sent (listed by public/api/blog-index.php). Renders nothing while loading,
// when there are none, or when the endpoint is missing (e.g. `next dev`).
export default function ExtraBlogPosts() {
  const [posts, setPosts] = useState<SentPost[]>([]);

  useEffect(() => {
    fetch("/api/blog-index.php", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : []))
      .then((d) => Array.isArray(d) && setPosts(d))
      .catch(() => {});
  }, []);

  return (
    <>
      {posts.map((post) => (
        // Plain <a>: these addresses are served by PHP, not by the exported pages.
        <a
          key={post.slug}
          href={`/blog/${post.slug}/`}
          className="group flex flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-forest-900/10 transition-shadow hover:shadow-lg"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={post.image}
            alt={post.title}
            loading="lazy"
            className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <div className="flex flex-1 flex-col p-5">
            <div className="flex items-center gap-2 text-[12px] text-forest-900/60">
              <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 font-semibold text-emerald-800">Blog</span>
              {post.date && <span>{formatBlogDate(post.date)}</span>}
            </div>
            <h2 className="mt-3 font-display text-xl font-medium leading-snug text-forest-950">{post.title}</h2>
            {post.excerpt && <p className="mt-2 text-[14px] leading-relaxed text-forest-900/70">{post.excerpt}</p>}
            <span className="mt-4 inline-flex items-center gap-1.5 pt-1 text-[13px] font-semibold text-emerald-700">
              Read article
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
          </div>
        </a>
      ))}
    </>
  );
}
