import { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = "https://www.wadiallawami.om";

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    },
    sitemap: [`${baseUrl}/sitemap.xml`, `${baseUrl}/blog-sitemap.xml`],
    host: baseUrl,
  };
}
