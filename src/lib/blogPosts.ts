import type { Faq } from "@/components/FAQSection";

// Blog content lives here. To add a post, append an object to `blogPosts`; the list page,
// detail page, sitemap and static export pick it up automatically.
// NOTE: the three posts below are starter drafts written from information already on the site.
// Review and edit them (or replace them) before publishing.

export interface BlogSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  /** ISO date, YYYY-MM-DD */
  date: string;
  category: string;
  readMinutes: number;
  image: string;
  imageAlt: string;
  intro: string;
  sections: BlogSection[];
  /** Related links shown at the end of the post. */
  cta?: { label: string; href: string };
  /** Shown as an FAQ block (with FAQPage schema) under the article. */
  faqs?: Faq[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "choosing-indoor-plants-for-homes-in-muscat",
    title: "Choosing Indoor Plants for Homes in Muscat",
    excerpt:
      "What to look for when buying indoor plants in Oman, from light and potting mix to pot size and aftercare.",
    date: "2026-12-16",
    category: "Plant Care",
    readMinutes: 4,
    image: "/images/space_indoor_sanctuary.webp",
    imageAlt: "Indoor plants arranged in a bright living space",
    intro:
      "Air-conditioned rooms, strong sunlight at the window and dry air all affect how indoor plants perform in Oman. A little planning before you buy makes the difference between a plant that settles in and one that struggles.",
    sections: [
      {
        heading: "Match the plant to the light",
        paragraphs: [
          "Look at where the plant will live before you choose it. A bright spot near a window suits sun-loving plants, while a corner away from the window needs plants that tolerate lower light.",
          "Direct afternoon sun through glass can scorch leaves, so a sheer curtain or a little distance from the glass often helps.",
        ],
      },
      {
        heading: "Start with a good potting substrate",
        paragraphs: [
          "Indoor plants do best in a well-draining potting substrate that holds some moisture without staying soggy. Peat-based substrates and perlite are common ingredients.",
        ],
        bullets: [
          "Choose a pot with drainage holes.",
          "Pick a pot slightly larger than the root ball.",
          "Avoid letting water sit in the saucer.",
        ],
      },
      {
        heading: "Water by touch, not by calendar",
        paragraphs: [
          "Check the top of the substrate before watering. Water when it feels dry, and water thoroughly, letting the excess drain away. Overwatering is the most common cause of indoor plant problems.",
        ],
      },
      {
        heading: "Ask for help when you are unsure",
        paragraphs: [
          "Our nurseries in Seeb and Mabelah can help you choose plants for your space. Stock changes with the seasons, so contact us to check what is available.",
        ],
      },
    ],
    cta: { label: "Browse our nursery plants", href: "/nursery" },
    faqs: [
      {
        q: "Where can I buy indoor plants in Seeb, Oman?",
        a: "Our nursery in Seeb, Muscat stocks indoor plants, and you can also visit our Mabelah site. Contact us to check what is currently in stock.",
      },
      {
        q: "What type of potting soil is suitable for indoor plants?",
        a: "A well-draining potting substrate is the usual choice. We supply potting substrates, peat moss, perlite and pine bark under Soil & Growing Media, and our team can recommend a mix for your plants.",
      },
      {
        q: "How often should I water indoor plants?",
        a: "Check the top of the substrate and water when it feels dry, letting excess water drain away. Overwatering is the most common cause of indoor plant problems.",
      },
    ],
  },
  {
    slug: "planting-for-oman-climate-outdoor-plants-and-palms",
    title: "Planting for Oman's Climate: Outdoor Plants and Palms",
    excerpt:
      "A short guide to choosing outdoor plants, shrubs and palms that cope with Oman's heat, and settling them in well.",
    date: "2026-12-16",
    category: "Landscaping",
    readMinutes: 4,
    image: "/images/space_villa_garden.webp",
    imageAlt: "Villa garden with palms and shrubs",
    intro:
      "Summer heat is the main test for any outdoor planting in Oman. Plants that are grown or hardened locally have a head start, and a few habits after planting help them establish.",
    sections: [
      {
        heading: "Choose plants hardened for local conditions",
        paragraphs: [
          "Plants that have been cultivated or acclimatised for Oman's climate settle in faster than plants brought in from cooler regions. Palms, shrubs and ornamental plants are common choices for gardens and projects.",
        ],
      },
      {
        heading: "Plant at the right time and prepare the soil",
        bullets: [
          "Plant in cooler parts of the day to reduce stress.",
          "Improve the planting area with suitable growing media.",
          "Water in well after planting.",
        ],
      },
      {
        heading: "Set up reliable watering",
        paragraphs: [
          "Newly planted trees and shrubs need regular watering until they are established. A drip irrigation line or a garden hose that reaches every bed makes this easier and more consistent.",
        ],
      },
      {
        heading: "Planning a larger project?",
        paragraphs: [
          "We supply landscapers, contractors and developments with bulk plant orders. Use our wholesale page to ask about quantities and pricing.",
        ],
      },
    ],
    cta: { label: "Wholesale and project supply", href: "/wholesale" },
    faqs: [
      {
        q: "Where can I find outdoor plants in Muscat?",
        a: "Our Seeb and Mabelah nurseries carry outdoor plants including shrubs, palms, flowering plants and ornamental plants, grown or hardened for Oman's climate.",
      },
      {
        q: "Where can landscapers buy plants in bulk in Muscat?",
        a: "We regularly supply landscapers, contractors, hotels and developments with bulk plant orders. Use our Wholesale page or project supply enquiry to ask about quantities and pricing.",
      },
      {
        q: "Where can I buy ornamental plants and palm trees in Oman?",
        a: "Ornamental plants and palms are among our nursery categories, available at our Seeb and Mabelah sites. Contact us for specimen sizes and project quantities.",
      },
    ],
  },
  {
    slug: "essential-garden-supplies-for-home-gardeners",
    title: "Essential Garden Supplies for Home Gardeners",
    excerpt:
      "Pots, seeds, soil, watering supplies and tools: the basics worth having before you start a home garden.",
    date: "2026-12-16",
    category: "Garden Supplies",
    readMinutes: 3,
    image: "/images/category_tools.webp",
    imageAlt: "Garden tools and supplies",
    intro:
      "Whether you are starting a balcony garden or refreshing a backyard, a handful of well-chosen supplies covers most needs. Here is a simple checklist based on the product ranges we carry.",
    sections: [
      {
        heading: "Pots and planters",
        paragraphs: [
          "Choose pots with drainage and a size that suits the plant. Ceramic, terracotta-colour and plastic pots each suit different spaces, and self-watering and hanging options help on balconies.",
        ],
      },
      {
        heading: "Seeds and propagation",
        paragraphs: [
          "Vegetable, flower and herb seeds, together with seedling trays, let you start your own plants at home.",
        ],
      },
      {
        heading: "Soil and growing media",
        paragraphs: [
          "Potting substrates, peat moss, perlite and pine bark are the building blocks of healthy growth. Match the mix to what you are growing.",
        ],
      },
      {
        heading: "Watering and tools",
        paragraphs: [
          "A good garden hose, secateurs for pruning and a rake cover many everyday jobs. Plant food and liquid fertiliser help plants keep growing between seasons.",
        ],
        bullets: [
          "Pots and planters",
          "Seeds and seedling trays",
          "Potting substrate and growing media",
          "Hose and watering supplies",
          "Basic hand tools",
        ],
      },
    ],
    cta: { label: "Explore all products", href: "/products" },
    faqs: [
      {
        q: "What gardening supplies are available in Seeb?",
        a: "Our Seeb site offers plants plus five product categories: pots and planters, seeds and propagation, soil and growing media, watering and irrigation, and garden care and tools.",
      },
      {
        q: "Where can I find irrigation supplies in Seeb?",
        a: "Our Watering & Irrigation range covers garden hoses and related watering supplies. Visit our Seeb site or browse Products, and contact us for projects that need larger quantities.",
      },
      {
        q: "Where can I buy agricultural seeds in Oman?",
        a: "Our Seeds & Propagation range includes vegetable seeds, flower seeds, herb seeds and seedling trays. Contact us for larger or bulk quantities.",
      },
    ],
  },
];

export function getBlogPost(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}

export function sortedBlogPosts() {
  return [...blogPosts].sort((a, b) => b.date.localeCompare(a.date));
}

export function formatBlogDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** Same category first, then newest, never the current post. */
export function relatedBlogPosts(slug: string, limit = 3) {
  const current = getBlogPost(slug);
  const others = sortedBlogPosts().filter((p) => p.slug !== slug);
  const same = others.filter((p) => p.category === current?.category);
  const rest = others.filter((p) => p.category !== current?.category);
  return [...same, ...rest].slice(0, limit);
}

export function slugifyHeading(h: string) {
  return h.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}
