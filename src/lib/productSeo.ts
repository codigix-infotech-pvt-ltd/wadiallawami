// Page-wise SEO for /products/<category>. Add each category here as its SEO copy arrives;
// categories without an entry keep the generic metadata built in the page file.
export interface ProductSeo {
  title: string;
  description: string;
  keywords: string;
  /** Only when the Twitter text differs from the main description. */
  twitterDescription?: string;
  /** Short name used for the schema "about" Thing and the breadcrumb. */
  aboutName: string;
  breadcrumbName: string;
}

export const productSeo: Record<string, ProductSeo> = {
  "pots-planters": {
    title: "Garden Pots & Planters in Oman | Wadi Al Lawami",
    description:
      "Explore garden pots and planters in Oman, including terracotta, ceramic, resin and concrete options for homes, balconies, landscapes and commercial projects.",
    keywords:
      "Garden Pots Oman, Planters Oman, Plant Pots Oman, Terracotta Pots Oman, Ceramic Pots Oman, Resin Planters Oman, Concrete Planters Oman, Outdoor Planters Oman, Indoor Plant Pots Oman, Decorative Garden Pots Oman, Large Planters Oman, Garden Containers Oman",
    aboutName: "Garden Pots and Planters",
    breadcrumbName: "Pots & Planters",
  },
  "seeds-propagation": {
    title: "Seeds & Propagation Supplies in Oman | Wadi Al Lawami",
    description:
      "Explore vegetable seeds, flower seeds, propagation trays, rooting hormones and growing kits in Oman. Suitable for home gardens, nurseries and bulk orders.",
    twitterDescription:
      "Explore vegetable seeds, flower seeds, propagation trays, rooting hormones and growing kits in Oman for home gardens, nurseries and bulk orders.",
    keywords:
      "Seeds Oman, Vegetable Seeds Oman, Flower Seeds Oman, Gardening Seeds Oman, Seed Supplier Oman, Propagation Supplies Oman, Seed Trays Oman, Propagation Trays Oman, Rooting Hormones Oman, Growing Kits Oman, Nursery Supplies Oman, Bulk Seeds Oman",
    aboutName: "Seeds and Plant Propagation Supplies",
    breadcrumbName: "Seeds & Propagation",
  },
  "soil-growing-media": {
    title: "Soil & Growing Media Suppliers in Oman | Wadi Al Lawami",
    description:
      "Explore potting mixes, garden soil, organic compost, coco peat, mulch and soil conditioners in Oman for home gardens, nurseries and commercial projects.",
    keywords:
      "Soil Suppliers Oman, Growing Media Oman, Garden Soil Oman, Potting Mix Oman, Organic Compost Oman, Coco Peat Oman, Mulch Oman, Soil Conditioners Oman, Planting Soil Oman, Nursery Growing Media Oman, Commercial Landscaping Soil Oman, Gardening Soil Supplies Oman",
    aboutName: "Soil and Growing Media Products",
    breadcrumbName: "Soil & Growing Media",
  },
  "watering-irrigation": {
    title: "Watering & Irrigation Supplies in Oman | Wadi Al Lawami",
    description:
      "Explore drip irrigation systems, sprinklers, garden hoses, smart controllers and watering supplies in Oman for home gardens and commercial landscapes.",
    keywords:
      "Irrigation Supplies Oman, Watering Supplies Oman, Drip Irrigation Oman, Irrigation Systems Oman, Garden Sprinklers Oman, Garden Hoses Oman, Smart Irrigation Controllers Oman, Garden Watering Equipment Oman, Irrigation Equipment Supplier Oman, Landscape Irrigation Oman, Commercial Irrigation Oman, Garden Watering Systems Oman",
    aboutName: "Watering and Irrigation Supplies",
    breadcrumbName: "Watering & Irrigation",
  },
  "garden-care-tools": {
    title: "Garden Tools & Plant Care Supplies in Oman | Wadi Al Lawami",
    description:
      "Explore garden tools, pruning shears, hedge trimmers, protective gear and plant care products in Oman for home gardens, nurseries and commercial projects.",
    keywords:
      "Garden Tools Oman, Gardening Tools Oman, Plant Care Supplies Oman, Pruning Shears Oman, Hedge Trimmers Oman, Garden Equipment Oman, Garden Maintenance Tools Oman, Plant Care Products Oman, Gardening Accessories Oman, Nursery Tools Oman, Garden Protective Gear Oman, Landscaping Tools Oman",
    aboutName: "Garden Tools and Plant Care Supplies",
    breadcrumbName: "Garden Care & Tools",
  },
};

const SITE = "https://www.wadiallawami.om";

export function productSeoSchema(slug: string, seo: ProductSeo) {
  const url = `${SITE}/products/${slug}/`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#webpage`,
        url,
        name: seo.title,
        description: seo.description,
        isPartOf: { "@id": `${SITE}/#website` },
        about: { "@type": "Thing", name: seo.aboutName },
        inLanguage: "en",
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: "Products", item: `${SITE}/products/` },
          { "@type": "ListItem", position: 3, name: seo.breadcrumbName, item: url },
        ],
      },
    ],
  };
}
