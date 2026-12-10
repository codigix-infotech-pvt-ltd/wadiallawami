import type { Metadata } from "next";
import { productSeo, productSeoSchema } from "@/lib/productSeo";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductsHero from "@/components/products/ProductsHero";
import ProductsSubNav from "@/components/products/ProductsSubNav";
import ProductCatalogSection from "@/components/products/ProductCatalogSection";
import PerformanceBanner from "@/components/products/PerformanceBanner";
import RelatedCategories from "@/components/products/RelatedCategories";
import ProductsBottomCTA from "@/components/products/ProductsBottomCTA";
import { productCategories, getProductCategory } from "@/lib/productCategories";
import { findProductImages } from "@/lib/productImages";

export function generateStaticParams() {
  return productCategories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getProductCategory(slug);
  if (!category) return {};

  const categoryImages: Record<string, string> = {
    "pots-planters": "/images/category_pots.webp",
    "seeds-propagation": "/images/category_seeds.webp",
    "soil-growing-media": "/images/category_soil.webp",
    "watering-irrigation": "/images/category_irrigation.webp",
    "garden-care-tools": "/images/category_tools.webp",
  };

  const image = categoryImages[slug] || "/images/hero_oman_garden.webp";

  const seo = productSeo[slug];
  if (seo) {
    const url = `https://www.wadiallawami.om/products/${slug}/`;
    return {
      title: { absolute: seo.title },
      description: seo.description,
      keywords: seo.keywords,
      robots: { index: true, follow: true },
      alternates: { canonical: url },
      openGraph: {
        type: "website",
        title: seo.title,
        description: seo.description,
        url,
        siteName: "Wadi Al Lawami",
        images: [{ url: image, width: 1200, height: 630, alt: `${category.title} - Wadi Al Lawami Oman` }],
      },
      twitter: {
        card: "summary_large_image",
        title: seo.title,
        description: seo.twitterDescription ?? seo.description,
        images: [image],
      },
    };
  }

  return {
    title: `${category.title} - Garden Supplies in Oman`,
    description: `${category.description} High quality, climate-tested gardening products available at Wadi Al Lawami Seeb, Muscat.`,
    alternates: {
      canonical: `https://www.wadiallawami.om/products/${category.slug}`,
    },
    openGraph: {
      title: `${category.title} | Wadi Al Lawami Oman`,
      description: category.description,
      url: `https://www.wadiallawami.om/products/${category.slug}`,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: `${category.title} - Wadi Al Lawami Oman`,
        },
      ],
    },
  };
}


const productsCategoryColumn = {
  title: "Products",
  links: productCategories.map((c) => ({
    label: c.navLabel,
    href: `/products/${c.slug}`,
  })),
};

export default async function ProductCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: slug } = await params;
  const category = getProductCategory(slug);
  if (!category) notFound();

  return (
    <main className="overflow-x-hidden">
      {productSeo[category.slug] && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(productSeoSchema(category.slug, productSeo[category.slug])),
          }}
        />
      )}
      <Header />
      <ProductsHero category={category} />
      <ProductsSubNav activeSlug={category.slug} />
      <ProductCatalogSection categorySlug={category.slug} images={findProductImages(category.slug)} />
      <PerformanceBanner category={category} />
      <RelatedCategories currentHref={`/products/${category.slug}`} />
      <ProductsBottomCTA category={category} />
      <Footer categoryColumn={productsCategoryColumn} />
    </main>
  );
}
