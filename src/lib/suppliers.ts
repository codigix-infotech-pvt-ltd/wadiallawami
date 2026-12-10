export interface Supplier {
  name: string;
  logo: string;
  country: string;
  blurb: string;
  category: string;
}

export const supplierCategories = [
  "Growing Media & Substrates",
  "Pots & Planters",
  "Seeds",
  "Fertilisers & Plant Care",
  "Irrigation & Netting",
  "Nursery Partner",
] as const;

export const suppliers: Supplier[] = [
  // Growing Media & Substrates
  {
    name: "Free Peat",
    logo: "/suppliers/free-peat.webp",
    country: "Netherlands",
    blurb: "Peat-based growing media for professional horticulture, shipping containers and trucks to more than 35 countries.",
    category: "Growing Media & Substrates",
  },
  {
    name: "Nurme Turvas",
    logo: "/suppliers/nurme-turvas.webp",
    country: "Estonia",
    blurb: "One of the largest peat moss producers in Estonia since 1997, Free Peat's affiliate production site.",
    category: "Growing Media & Substrates",
  },
  {
    name: "Pindstrup",
    logo: "/suppliers/pindstrup.webp",
    country: "Denmark",
    blurb: "Family-owned grower-media producer founded in 1905, exporting substrates to over 100 countries.",
    category: "Growing Media & Substrates",
  },
  {
    name: "Bulrush",
    logo: "/suppliers/bulrush.webp",
    country: "Northern Ireland",
    blurb: "Producer of growing media and substrates since 1979, part of the Pindstrup Group.",
    category: "Growing Media & Substrates",
  },
  {
    name: "Kekkila-BVB",
    logo: "/suppliers/kekkila-bvb.webp",
    country: "Finland / Netherlands",
    blurb: "Finnish-Dutch growing media producer, formed from the merger of Kekkila and BVB Substrates.",
    category: "Growing Media & Substrates",
  },
  {
    name: "Floragard",
    logo: "/suppliers/floragard.webp",
    country: "Germany",
    blurb: "Substrate and potting soil manufacturer based in Oldenburg, with a history tracing back to 1919.",
    category: "Growing Media & Substrates",
  },
  // Pots & Planters
  {
    name: "Poppelmann (TEKU)",
    logo: "/suppliers/poppelmann-teku.webp",
    country: "Germany",
    blurb: "German plastic pot manufacturer; TEKU is its horticultural brand, widely used across nursery production.",
    category: "Pots & Planters",
  },
  {
    name: "Plastiken",
    logo: "/suppliers/plastiken.webp",
    country: "Spain",
    blurb: "Manufacturer of plastic planters, decorative and self-watering pots and related garden hardware.",
    category: "Pots & Planters",
  },
  {
    name: "Nuova Pasquini & Bini",
    logo: "/suppliers/nuova-pasquini-bini.webp",
    country: "Italy",
    blurb: "Plastic pot manufacturer based in Altopascio, producing planters for horticulture and urban green space.",
    category: "Pots & Planters",
  },
  {
    name: "HGP Home & Garden Pottery",
    logo: "/suppliers/hgp-home-garden-pottery.webp",
    country: "Malaysia",
    blurb: "Pottery manufacturer and exporter based in Ipoh, supplying ceramic garden pots and planters.",
    category: "Pots & Planters",
  },
  // Seeds
  {
    name: "Ball Colegrave",
    logo: "/suppliers/ball-colegrave.webp",
    country: "United Kingdom",
    blurb: "Breeder and supplier of flower and vegetable seeds and young plants, part of the international Ball group.",
    category: "Seeds",
  },
  {
    name: "AustraHort",
    logo: "/suppliers/austrahort.webp",
    country: "Australia",
    blurb: "Seed merchant supplying trees, shrubs, palms, ornamental plants and grass seed.",
    category: "Seeds",
  },
  {
    name: "Damani",
    logo: "/suppliers/damani.webp",
    country: "India",
    blurb: "Indian seed supplier.",
    category: "Seeds",
  },
  {
    name: "Biocarve Seeds",
    logo: "/suppliers/biocarve-seeds.webp",
    country: "India",
    blurb: "Seed producer and exporter based in Patiala, Punjab, trading for over 20 years in flower, vegetable and herb seeds.",
    category: "Seeds",
  },
  // Fertilisers & Plant Care
  {
    name: "Fertiplant B.V.",
    logo: "/suppliers/fertiplant.webp",
    country: "Netherlands",
    blurb: "Exporter of pot plants and cuttings based in Aalsmeer, shipping to over 60 countries.",
    category: "Fertilisers & Plant Care",
  },
  {
    name: "Anorel",
    logo: "/suppliers/anorel.webp",
    country: "Belgium",
    blurb: "Family-owned manufacturer of water-soluble fertilisers and biostimulants since 1995, supplying over 40 countries.",
    category: "Fertilisers & Plant Care",
  },
  {
    name: "Growth Technology",
    logo: "/suppliers/growth-technology.webp",
    country: "United Kingdom",
    blurb: "Manufacturer of plant nutrients and growing supplements for professional and hobby horticulture.",
    category: "Fertilisers & Plant Care",
  },
  {
    name: "Chrysal International",
    logo: "/suppliers/chrysal-international.webp",
    country: "Netherlands",
    blurb: "Specialist in floral care and cut-flower treatment products, including leaf shine and floral foam.",
    category: "Fertilisers & Plant Care",
  },
  // Irrigation & Netting
  {
    name: "Tricoflex",
    logo: "/suppliers/tricoflex.webp",
    country: "France",
    blurb: "Manufacturer of watering, high-pressure and construction hoses, plus sprayers, connectors, timers and sprinklers.",
    category: "Irrigation & Netting",
  },
  {
    name: "B&V Agro Irrigation Co",
    logo: "/suppliers/bv-agro-irrigation.webp",
    country: "India",
    blurb: "India's oldest shade net manufacturer, established 1988. Makes HDPE shade nets, weed mats, insect mesh and anti-hail netting.",
    category: "Irrigation & Netting",
  },
  // Nursery Partner
  {
    name: "Tropica Nursery",
    logo: "/suppliers/tropica-nursery.webp",
    country: "India",
    blurb: "Export-oriented wholesale nursery established 1997, ~60 acres near Vangani. Grows Adeniums, Euphorbia, foliage, bromeliads and succulents.",
    category: "Nursery Partner",
  },
];
