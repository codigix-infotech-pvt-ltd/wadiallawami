import type { LucideIcon } from "lucide-react";
import {
  ShieldCheck,
  Home,
  Truck,
  Sun,
  Droplet,
  Layers,
  Building2,
  Clock,
  Users,
  Leaf,
  Sprout,
  Wrench,
  Package,
  Sparkles,
  HeartHandshake,
  Gauge,
  Recycle,
  Boxes,
  Hammer,
  Scissors,
  Zap,
  CloudSun,
  Timer,
  BadgeCheck,
  Flower2,
  Amphora,
  Shovel,
} from "lucide-react";

export interface ProductItem {
  id: string;
  name: string;
  desc: string;
  icon: LucideIcon;
  palette: string;
  image: string;
  categoryTag: string;
  size?: string;
  material?: string;
  badge?: string;
}

export interface FilterGroup {
  title: string;
  options: string[];
}

export interface FeaturePoint {
  label: string;
  desc: string;
  icon: LucideIcon;
}

export interface ProductCategory {
  slug: string;
  navLabel: string;
  title: string;
  tagline: string;
  description: string;
  heroImage: string;
  quickFacts: { label: string; icon: LucideIcon }[];
  script: string[];
  heroPalette: string;
  filters: {
    category: FilterGroup;
    secondary: FilterGroup;
    tertiary: FilterGroup;
    showColor: boolean;
    colors?: string[];
  };
  totalProducts: number;
  products: ProductItem[];
  performance: {
    eyebrow: string;
    title: string;
    description: string;
    features: FeaturePoint[];
    palette: string;
  };
  needHelp: { title: string; desc: string; button: string };
  bottomCTA: {
    title: string;
    desc: string;
    points: FeaturePoint[];
  };
}

export const productCategories: ProductCategory[] = [
  {
    slug: "pots-planters",
    navLabel: "Pots & Planters",
    title: "Pots & Planters",
    tagline: "Beautiful spaces begin with the right foundation.",
    description:
      "From balcony-sized pots to statement planters for entrances and commercial projects, explore our range of pots and planters designed for Oman's climate.",
    heroImage: "/images/category_pots.webp",
    quickFacts: [
      { label: "Weather Resistant Options", icon: ShieldCheck },
      { label: "Wide Range of Styles & Sizes", icon: Layers },
      { label: "Suitable for Homes, Landscapes & Projects", icon: Home },
      { label: "Bulk Supply Available", icon: Truck },
    ],
    script: ["Better", "Spaces", "Brighter", "Tomorrows"],
    heroPalette: "clay",
    filters: {
      category: {
        title: "Category",
        options: ["All Pots & Planters", "Terracotta Planters", "Resin Planters", "Decorative Planters", "Large Planters", "Hanging Planters", "Ceramic Planters", "Planter Accessories"],
      },
      secondary: { title: "Size Range", options: ["Small (Up to 20cm)", "Medium (20cm – 40cm)", "Large (40cm – 80cm)", "Extra Large (80cm+)"] },
      tertiary: { title: "Material", options: ["Terracotta", "Resin", "Ceramic", "Concrete", "Plastic", "Metal"] },
      showColor: true,
      colors: ["#b9754a", "#2b2b28", "#9a988f", "#ddd1b0", "#1c4231"],
    },
    totalProducts: 48,
    products: [
      {
        id: "pp-1",
        name: "Artisan Terracotta Planter",
        desc: "Handcrafted porous clay planter providing superior root aeration in hot climates.",
        icon: Amphora,
        palette: "clay",
        image: "/images/category_pots.webp",
        categoryTag: "Terracotta Planters",
        size: "Medium (20cm – 40cm)",
        material: "Terracotta",
        badge: "Best Seller",
      },
      {
        id: "pp-2",
        name: "UV-Shielded Resin Planter",
        desc: "Lightweight, crack-resistant planter with built-in thermal insulation for direct sun.",
        icon: Amphora,
        palette: "sand",
        image: "/images/space_balcony_oasis.webp",
        categoryTag: "Resin Planters",
        size: "Medium (20cm – 40cm)",
        material: "Resin",
        badge: "Sun Proof",
      },
      {
        id: "pp-3",
        name: "Architectural Grand Planter",
        desc: "Substantial statement planter ideal for villa gateways, hotel lobbies, and large palm specimens.",
        icon: Amphora,
        palette: "soil",
        image: "/images/hero_oman_garden.webp",
        categoryTag: "Large Planters",
        size: "Extra Large (80cm+)",
        material: "Concrete",
        badge: "Specimen Size",
      },
      {
        id: "pp-4",
        name: "Modern Indoor Ceramic Pot",
        desc: "Smooth glazed designer ceramic pot perfect for interior foliage and reception areas.",
        icon: Amphora,
        palette: "moss",
        image: "/images/space_indoor_sanctuary.webp",
        categoryTag: "Ceramic Planters",
        size: "Small (Up to 20cm)",
        material: "Ceramic",
        badge: "Indoor Premium",
      },
      {
        id: "pp-5",
        name: "Balcony Hanging Planter",
        desc: "Space-efficient hanging basket with drainage reservoir for vibrant cascading flowers.",
        icon: Amphora,
        palette: "bloom",
        image: "/images/space_balcony_oasis.webp",
        categoryTag: "Hanging Planters",
        size: "Small (Up to 20cm)",
        material: "Plastic",
        badge: "Balcony Pick",
      },
      {
        id: "pp-6",
        name: "Sculpted Decorative Urn",
        desc: "Mediterranean inspired decorative vessel designed for courtyard features and pool decks.",
        icon: Amphora,
        palette: "clay",
        image: "/images/category_pots.webp",
        categoryTag: "Decorative Planters",
        size: "Large (40cm – 80cm)",
        material: "Terracotta",
        badge: "Heritage Style",
      },
      {
        id: "pp-7",
        name: "Heavy-Duty Concrete Trough",
        desc: "Reinforced geometric planter for modern architectural boundaries and rooftop gardens.",
        icon: Amphora,
        palette: "navy",
        image: "/images/project_luxury_resort.webp",
        categoryTag: "Large Planters",
        size: "Extra Large (80cm+)",
        material: "Concrete",
        badge: "Commercial Grade",
      },
      {
        id: "pp-8",
        name: "Terracotta Herb & Bowl Pot",
        desc: "Wide shallow planter ideal for succulents, fragrant herbs, and bonsai arrangements.",
        icon: Amphora,
        palette: "sand",
        image: "/images/space_villa_garden.webp",
        categoryTag: "Terracotta Planters",
        size: "Medium (20cm – 40cm)",
        material: "Terracotta",
        badge: "Herb Garden",
      },
      {
        id: "pp-9",
        name: "Resin Fluted Column Planter",
        desc: "Contemporary fluted vertical planter that adds height and sophistication to entrances.",
        icon: Amphora,
        palette: "sand",
        image: "/images/category_pots.webp",
        categoryTag: "Resin Planters",
        size: "Large (40cm – 80cm)",
        material: "Resin",
        badge: "New Arrival",
      },
      {
        id: "pp-10",
        name: "Glazed Botanical Planter",
        desc: "Hand-finished glazed pottery with vibrant mineral luster for luxury home decor.",
        icon: Amphora,
        palette: "bloom",
        image: "/images/space_indoor_sanctuary.webp",
        categoryTag: "Ceramic Planters",
        size: "Medium (20cm – 40cm)",
        material: "Ceramic",
        badge: "Hand Glazed",
      },
      {
        id: "pp-11",
        name: "Villa Garden Planter Set",
        desc: "Harmonious three-piece nesting planter trio for tiered botanical styling.",
        icon: Amphora,
        palette: "soil",
        image: "/images/space_villa_garden.webp",
        categoryTag: "Decorative Planters",
        size: "Large (40cm – 80cm)",
        material: "Terracotta",
        badge: "3-Piece Set",
      },
      {
        id: "pp-12",
        name: "Planter Trolleys & Saucers",
        desc: "Heavy-duty wheeled caddies, clay saucers, and pot risers for effortless maintenance.",
        icon: Package,
        palette: "forest",
        image: "/images/category_tools.webp",
        categoryTag: "Planter Accessories",
        size: "Medium (20cm – 40cm)",
        material: "Metal",
        badge: "Essential",
      },
    ],
    performance: {
      eyebrow: "Designed for Oman's Climate",
      title: "Planters That Perform",
      description:
        "Our pots and planters are selected for durability, UV resistance and long-term performance in Oman's heat, making them ideal for both residential and commercial projects.",
      features: [
        { label: "UV Resistant", desc: "Built for intense sunlight without discoloration.", icon: Sun },
        { label: "Thermal Root Protection", desc: "Prevents root overheating in extreme summer.", icon: Droplet },
        { label: "Wide Range of Sizes", desc: "From tabletop succulents to 2-meter palm urns.", icon: Leaf },
        { label: "Commercial Project Supply", desc: "Bulk quantities for hotels and developments.", icon: Building2 },
      ],
      palette: "clay",
    },
    needHelp: {
      title: "Need Help Choosing?",
      desc: "Our horticultural team can recommend the ideal pot sizes, drainage options, and styling for your space.",
      button: "Enquire with Our Team",
    },
    bottomCTA: {
      title: "Need Help Choosing the Right Planter?",
      desc: "Tell us about your space and our team will recommend the best options for your home, garden or project.",
      points: [
        { label: "Personalised Advice", desc: "For homes and projects.", icon: Users },
        { label: "Project Support", desc: "Bulk supply available.", icon: HeartHandshake },
        { label: "Quick Response", desc: "Our team will get back to you.", icon: Clock },
      ],
    },
  },
  {
    slug: "seeds-propagation",
    navLabel: "Seeds & Propagation",
    title: "Seeds & Propagation",
    tagline: "Every garden starts with a good beginning.",
    description:
      "From vegetable and flower seeds to propagation trays and rooting hormones, everything you need to start growing, hardened for Oman's growing seasons.",
    heroImage: "/images/category_seeds.webp",
    quickFacts: [
      { label: "Season-Ready Seed Varieties", icon: Sprout },
      { label: "Wide Range of Varieties", icon: Layers },
      { label: "Suitable for Home & Nursery Use", icon: Home },
      { label: "Bulk Supply Available", icon: Truck },
    ],
    script: ["Small Starts", "Strong", "Roots"],
    heroPalette: "moss",
    filters: {
      category: {
        title: "Category",
        options: ["All Seeds & Propagation", "Vegetable Seeds", "Flower Seeds", "Propagation Trays", "Seedling Plugs", "Rooting Hormones", "Growing Kits"],
      },
      secondary: { title: "Pack Size", options: ["Small Pack", "Standard Pack", "Bulk Pack", "Trade Pack"] },
      tertiary: { title: "Type", options: ["Organic", "Hybrid", "Heirloom", "Treated", "Untreated"] },
      showColor: false,
    },
    totalProducts: 36,
    products: [
      {
        id: "sp-1",
        name: "Gulf Season Vegetable Seeds",
        desc: "Curated heirloom and hybrid seed packs specifically matched for Oman's cool and shoulder growing months.",
        icon: Sprout,
        palette: "moss",
        image: "/images/category_seeds.webp",
        categoryTag: "Vegetable Seeds",
        size: "Standard Pack",
        material: "Organic",
        badge: "High Germination",
      },
      {
        id: "sp-2",
        name: "Vibrant Annual Flower Seeds",
        desc: "Heat-tolerant blooming varieties including Zinnia, Petunia, and Marigold for dazzling garden color.",
        icon: Flower2,
        palette: "bloom",
        image: "/images/space_balcony_oasis.webp",
        categoryTag: "Flower Seeds",
        size: "Standard Pack",
        material: "Hybrid",
        badge: "Top Rated",
      },
      {
        id: "sp-3",
        name: "Multi-Cell Propagation Tray",
        desc: "Durable 50 and 104-cell seedling propagation trays engineered for repeated commercial and home use.",
        icon: Sprout,
        palette: "soil",
        image: "/images/nursery_greenhouse.webp",
        categoryTag: "Propagation Trays",
        size: "Standard Pack",
        material: "Treated",
        badge: "Reusable",
      },
      {
        id: "sp-4",
        name: "Advanced Rooting Hormone Gel",
        desc: "High-efficacy rooting formula that accelerates root striking on hardwood and softwood cuttings.",
        icon: Droplet,
        palette: "water",
        image: "/images/about_heritage_nursery.webp",
        categoryTag: "Rooting Hormones",
        size: "Small Pack",
        material: "Organic",
        badge: "Fast Strike",
      },
      {
        id: "sp-5",
        name: "Biodegradable Seedling Plugs",
        desc: "Compressed coco-fiber plugs for shock-free transplanting directly into garden soil.",
        icon: Sprout,
        palette: "moss",
        image: "/images/category_soil.webp",
        categoryTag: "Seedling Plugs",
        size: "Bulk Pack",
        material: "Organic",
        badge: "Zero Shock",
      },
      {
        id: "sp-6",
        name: "Complete Home Nursery Growing Kit",
        desc: "All-in-one germination kit featuring humidity dome, heat mat, seed substrate, and starter varieties.",
        icon: Package,
        palette: "forest",
        image: "/images/category_seeds.webp",
        categoryTag: "Growing Kits",
        size: "Trade Pack",
        material: "Hybrid",
        badge: "Complete Kit",
      },
    ],
    performance: {
      eyebrow: "Built for Germination Success",
      title: "Seeds That Sprout, Trays That Last",
      description:
        "Our seeds and propagation supplies are chosen for reliable germination and sturdy, reusable equipment that holds up to repeated seasons of use.",
      features: [
        { label: "High Germination Rate", desc: "Tested varieties for local conditions.", icon: Gauge },
        { label: "Reusable Trays", desc: "Durable enough for season after season.", icon: Recycle },
        { label: "Wide Variety", desc: "Vegetables, flowers and herbs in one place.", icon: Leaf },
        { label: "Project Supply", desc: "Available for bulk requirements.", icon: Building2 },
      ],
      palette: "moss",
    },
    needHelp: {
      title: "Need Help Choosing?",
      desc: "Our team can help you pick the right seeds and starter supplies.",
      button: "Enquire with Our Team",
    },
    bottomCTA: {
      title: "Need Help Starting Your Garden?",
      desc: "Tell us what you're hoping to grow and our team will recommend the right seeds and propagation supplies.",
      points: [
        { label: "Personalised Advice", desc: "For homes and nurseries.", icon: Users },
        { label: "Project Support", desc: "Bulk supply available.", icon: HeartHandshake },
        { label: "Quick Response", desc: "Our team will get back to you.", icon: Clock },
      ],
    },
  },
  {
    slug: "soil-growing-media",
    navLabel: "Soil & Growing Media",
    title: "Soil & Growing Media",
    tagline: "Healthy growth starts below the surface.",
    description:
      "From potting mixes to soil conditioners and mulch, our growing media is formulated to support healthy root development in Oman's soil and climate.",
    heroImage: "/images/category_soil.webp",
    quickFacts: [
      { label: "Formulated for Local Soil", icon: Sprout },
      { label: "Wide Range of Blends", icon: Layers },
      { label: "Suitable for Homes & Projects", icon: Home },
      { label: "Bulk Supply Available", icon: Truck },
    ],
    script: ["Rooted", "In Good", "Ground"],
    heroPalette: "soil",
    filters: {
      category: {
        title: "Category",
        options: ["All Soil & Growing Media", "Potting Mix", "Garden Soil", "Compost", "Soil Conditioners", "Mulch", "Fertilisers"],
      },
      secondary: { title: "Pack Size", options: ["Small Bag (5–10L)", "Medium Bag (20–40L)", "Large Bag (50L+)", "Bulk / Trade"] },
      tertiary: { title: "Type", options: ["Organic", "Peat-Free", "Mineral-Based", "Slow-Release"] },
      showColor: false,
    },
    totalProducts: 32,
    products: [
      {
        id: "sm-1",
        name: "Premium Horticultural Potting Mix",
        desc: "Rich aerated blend enriched with perlite, organic matter, and slow-release nutrients for containers.",
        icon: Layers,
        palette: "soil",
        image: "/images/category_soil.webp",
        categoryTag: "Potting Mix",
        size: "Medium Bag (20–40L)",
        material: "Organic",
        badge: "Top Seller",
      },
      {
        id: "sm-2",
        name: "Desert Soil Conditioner",
        desc: "Specially formulated to loosen heavy clays and improve water retention in sandy Omani ground.",
        icon: Droplet,
        palette: "water",
        image: "/images/about_heritage_nursery.webp",
        categoryTag: "Soil Conditioners",
        size: "Large Bag (50L+)",
        material: "Mineral-Based",
        badge: "Oman Formula",
      },
      {
        id: "sm-3",
        name: "Pure Organic Compost",
        desc: "Fully composted and pasteurized organic fertilizer that enriches microbial soil health.",
        icon: Shovel,
        palette: "moss",
        image: "/images/category_soil.webp",
        categoryTag: "Compost",
        size: "Medium Bag (20–40L)",
        material: "Organic",
        badge: "100% Organic",
      },
      {
        id: "sm-4",
        name: "Moisture-Locking Pine Bark Mulch",
        desc: "Reduces soil surface evaporation by up to 60% while suppressing weed growth in garden beds.",
        icon: Layers,
        palette: "soil",
        image: "/images/space_villa_garden.webp",
        categoryTag: "Mulch",
        size: "Large Bag (50L+)",
        material: "Organic",
        badge: "Water Saver",
      },
      {
        id: "sm-5",
        name: "Palm & Cactus Fast-Drain Mix",
        desc: "Coarse volcanic mineral substrate engineered for palms, desert roses, and arid succulents.",
        icon: Sun,
        palette: "sand",
        image: "/images/category_pots.webp",
        categoryTag: "Potting Mix",
        size: "Medium Bag (20–40L)",
        material: "Mineral-Based",
        badge: "Fast Draining",
      },
      {
        id: "sm-6",
        name: "Expanded Coco-Peat Block",
        desc: "Sterile, pH-balanced renewable growing media that expands to 70L when hydrated.",
        icon: Package,
        palette: "soil",
        image: "/images/category_seeds.webp",
        categoryTag: "Potting Mix",
        size: "Bulk / Trade",
        material: "Peat-Free",
        badge: "Eco Choice",
      },
    ],
    performance: {
      eyebrow: "Formulated for Omani Soil",
      title: "Growing Media Built to Perform",
      description:
        "Our soils and growing media are blended to hold moisture, drain well and support strong root systems, even in Oman's heat and sandy native soil.",
      features: [
        { label: "Nutrient-Rich", desc: "Formulated to support healthy growth.", icon: Sprout },
        { label: "Improves Drainage", desc: "Reduces waterlogging in heavy heat.", icon: Droplet },
        { label: "Wide Range", desc: "Blends for pots, beds and landscaping.", icon: Leaf },
        { label: "Bulk Supply", desc: "Available for large projects.", icon: Building2 },
      ],
      palette: "soil",
    },
    needHelp: {
      title: "Need Help Choosing?",
      desc: "Our team can help you find the right soil or growing media.",
      button: "Enquire with Our Team",
    },
    bottomCTA: {
      title: "Need Help Choosing the Right Soil?",
      desc: "Tell us what you're planting and our team will recommend the best growing media for the job.",
      points: [
        { label: "Personalised Advice", desc: "For homes and projects.", icon: Users },
        { label: "Project Support", desc: "Bulk supply available.", icon: HeartHandshake },
        { label: "Quick Response", desc: "Our team will get back to you.", icon: Clock },
      ],
    },
  },
  {
    slug: "watering-irrigation",
    navLabel: "Watering & Irrigation",
    title: "Watering & Irrigation",
    tagline: "Consistent water, even in the hottest months.",
    description:
      "From drip irrigation kits to hoses, timers and sprinklers, our watering products are chosen to keep gardens and landscapes hydrated through Oman's summers.",
    heroImage: "/images/category_irrigation.webp",
    quickFacts: [
      { label: "Built for High Heat", icon: Sun },
      { label: "Wide Range of Systems", icon: Layers },
      { label: "Suitable for Homes & Projects", icon: Home },
      { label: "Bulk Supply Available", icon: Truck },
    ],
    script: ["Every Drop", "Counts"],
    heroPalette: "water",
    filters: {
      category: {
        title: "Category",
        options: ["All Watering & Irrigation", "Drip Irrigation", "Sprinklers", "Hoses & Reels", "Timers & Controllers", "Watering Cans", "Irrigation Accessories"],
      },
      secondary: { title: "Coverage", options: ["Small Garden", "Medium Garden", "Large Garden / Landscape", "Commercial / Project"] },
      tertiary: { title: "Type", options: ["Manual", "Automatic", "Solar-Powered", "Smart / App-Controlled"] },
      showColor: false,
    },
    totalProducts: 40,
    products: [
      {
        id: "wi-1",
        name: "Automatic Drip Irrigation Kit",
        desc: "Complete 50-emitter micro-drip kit for planters, hedges, and flower beds with pressure regulator.",
        icon: Droplet,
        palette: "water",
        image: "/images/category_irrigation.webp",
        categoryTag: "Drip Irrigation",
        size: "Medium Garden",
        material: "Automatic",
        badge: "Water Efficient",
      },
      {
        id: "wi-2",
        name: "Smart Solar Irrigation Controller",
        desc: "Dual-zone programmable digital timer with rain sensor input and UV-hardened solar panel.",
        icon: Droplet,
        palette: "navy",
        image: "/images/category_irrigation.webp",
        categoryTag: "Timers & Controllers",
        size: "Large Garden / Landscape",
        material: "Solar-Powered",
        badge: "Solar Tech",
      },
      {
        id: "wi-3",
        name: "Anti-Kink Heavy Duty Garden Hose",
        desc: "Multi-layered rubberized garden hose designed to withstand 50°C summer pavement temperatures.",
        icon: Droplet,
        palette: "moss",
        image: "/images/space_villa_garden.webp",
        categoryTag: "Hoses & Reels",
        size: "Medium Garden",
        material: "Manual",
        badge: "Heat Proof",
      },
      {
        id: "wi-4",
        name: "Rotary Gear-Drive Lawn Sprinkler",
        desc: "Adjustable 360-degree pop-up sprinkler delivering even precipitation across turf and groundcover.",
        icon: Droplet,
        palette: "water",
        image: "/images/project_luxury_resort.webp",
        categoryTag: "Sprinklers",
        size: "Large Garden / Landscape",
        material: "Automatic",
        badge: "Commercial",
      },
      {
        id: "wi-5",
        name: "Precision Botanical Watering Can",
        desc: "Ergonomic stainless steel and copper long-spout can for delicate indoor pots and seedlings.",
        icon: Droplet,
        palette: "clay",
        image: "/images/space_indoor_sanctuary.webp",
        categoryTag: "Watering Cans",
        size: "Small Garden",
        material: "Manual",
        badge: "Precision Spout",
      },
      {
        id: "wi-6",
        name: "Commercial Irrigation Fittings Pack",
        desc: "Locking barbed tees, elbows, inline filters, and shut-off valves for customized irrigation manifolds.",
        icon: Wrench,
        palette: "sand",
        image: "/images/category_tools.webp",
        categoryTag: "Irrigation Accessories",
        size: "Commercial / Project",
        material: "Manual",
        badge: "Pro Grade",
      },
    ],
    performance: {
      eyebrow: "Engineered for Omani Heat",
      title: "Irrigation That Keeps Up",
      description:
        "Our irrigation products are selected to handle long, hot growing seasons without failing, so your garden or project stays consistently watered.",
      features: [
        { label: "Water-Efficient", desc: "Targeted delivery reduces waste.", icon: Droplet },
        { label: "Heat-Resistant Materials", desc: "Built to withstand direct sun.", icon: Sun },
        { label: "Wide Range", desc: "From single pots to full landscapes.", icon: Leaf },
        { label: "Project Supply", desc: "Available for bulk requirements.", icon: Building2 },
      ],
      palette: "water",
    },
    needHelp: {
      title: "Need Help Choosing?",
      desc: "Our team can help you design the right irrigation setup.",
      button: "Enquire with Our Team",
    },
    bottomCTA: {
      title: "Need Help Planning Your Irrigation?",
      desc: "Tell us about your space and our team will recommend the right watering system.",
      points: [
        { label: "Personalised Advice", desc: "For homes and projects.", icon: Users },
        { label: "Project Support", desc: "Bulk supply available.", icon: HeartHandshake },
        { label: "Quick Response", desc: "Our team will get back to you.", icon: Clock },
      ],
    },
  },
  {
    slug: "garden-care-tools",
    navLabel: "Garden Care & Tools",
    title: "Garden Care & Tools",
    tagline: "The right tool makes every job easier.",
    description:
      "From hand tools to protective gear and plant care products, everything you need to maintain a healthy garden, built to handle regular outdoor use.",
    heroImage: "/images/category_tools.webp",
    quickFacts: [
      { label: "Built for Daily Use", icon: ShieldCheck },
      { label: "Wide Range of Tools", icon: Layers },
      { label: "Suitable for Homes & Projects", icon: Home },
      { label: "Bulk Supply Available", icon: Truck },
    ],
    script: ["Tend It", "With Care"],
    heroPalette: "forest",
    filters: {
      category: {
        title: "Category",
        options: ["All Garden Care & Tools", "Hand Tools", "Power Tools", "Pruning & Cutting", "Protective Gear", "Storage & Carts", "Plant Care Products"],
      },
      secondary: { title: "Type", options: ["Manual", "Powered", "Battery-Operated"] },
      tertiary: { title: "Material", options: ["Steel", "Aluminium", "Wood", "Plastic"] },
      showColor: false,
    },
    totalProducts: 44,
    products: [
      {
        id: "gt-1",
        name: "High-Carbon Steel Pruning Shears",
        desc: "Precision bypass pruner with ergonomic rubber grip for clean cuts on palms, bougainvillea and shrubs.",
        icon: Wrench,
        palette: "forest",
        image: "/images/category_tools.webp",
        categoryTag: "Pruning & Cutting",
        size: "Manual",
        material: "Steel",
        badge: "Pro Choice",
      },
      {
        id: "gt-2",
        name: "Ergonomic Hand Trowel & Transplanter",
        desc: "Rust-resistant cast aluminum blade with depth markers and comfort non-slip handle.",
        icon: Shovel,
        palette: "clay",
        image: "/images/category_tools.webp",
        categoryTag: "Hand Tools",
        size: "Manual",
        material: "Aluminium",
        badge: "Rust Proof",
      },
      {
        id: "gt-3",
        name: "Heavy-Duty Landscape Wheelbarrow",
        desc: "Seamless steel tray with puncture-proof pneumatic tire for hauling soil, mulch and stone.",
        icon: Wrench,
        palette: "sand",
        image: "/images/space_villa_garden.webp",
        categoryTag: "Storage & Carts",
        size: "Manual",
        material: "Steel",
        badge: "Heavy Duty",
      },
      {
        id: "gt-4",
        name: "Breathable Thorn-Proof Gloves",
        desc: "Reinforced nitrile palm gloves providing optimal grip and protection against thorns and spines.",
        icon: ShieldCheck,
        palette: "soil",
        image: "/images/category_tools.webp",
        categoryTag: "Protective Gear",
        size: "Manual",
        material: "Plastic",
        badge: "Thorn Proof",
      },
      {
        id: "gt-5",
        name: "Cordless Hedge Trimmer",
        desc: "Dual-action 20V battery-powered blade for neat and fast boundary hedge maintenance.",
        icon: Wrench,
        palette: "moss",
        image: "/images/nursery_greenhouse.webp",
        categoryTag: "Power Tools",
        size: "Battery-Operated",
        material: "Steel",
        badge: "Cordless",
      },
      {
        id: "gt-6",
        name: "Organic Neem Oil Plant Spray",
        desc: "Natural, non-toxic bio-pesticide protecting against whitefly, aphids, and powdery mildew.",
        icon: ShieldCheck,
        palette: "bloom",
        image: "/images/space_balcony_oasis.webp",
        categoryTag: "Plant Care Products",
        size: "Manual",
        material: "Plastic",
        badge: "Eco Shield",
      },
    ],
    performance: {
      eyebrow: "Built to Last",
      title: "Tools That Work as Hard as You Do",
      description:
        "Our garden tools are chosen for solid construction and comfortable daily use, standing up to Oman's heat, dust and regular outdoor wear.",
      features: [
        { label: "Durable Construction", desc: "Built for repeated, heavy use.", icon: ShieldCheck },
        { label: "Comfortable Grip", desc: "Designed for long working sessions.", icon: HeartHandshake },
        { label: "Wide Range", desc: "From hand tools to powered equipment.", icon: Leaf },
        { label: "Project Supply", desc: "Available for bulk requirements.", icon: Building2 },
      ],
      palette: "forest",
    },
    needHelp: {
      title: "Need Help Choosing?",
      desc: "Our team can help you find the right tools for the job.",
      button: "Enquire with Our Team",
    },
    bottomCTA: {
      title: "Need Help Choosing the Right Tools?",
      desc: "Tell us what you're working on and our team will recommend the right tools and equipment.",
      points: [
        { label: "Personalised Advice", desc: "For homes and projects.", icon: Users },
        { label: "Project Support", desc: "Bulk supply available.", icon: HeartHandshake },
        { label: "Quick Response", desc: "Our team will get back to you.", icon: Clock },
      ],
    },
  },
];

export function getProductCategory(slug: string) {
  return productCategories.find((c) => c.slug === slug);
}

export const shopCategories = [
  { label: "Plants & Nursery", href: "/nursery", icon: Flower2, palette: "moss" },
  ...productCategories.map((c) => ({
    label: c.navLabel,
    href: `/products/${c.slug}`,
    icon:
      c.slug === "pots-planters"
        ? Amphora
        : c.slug === "seeds-propagation"
        ? Sprout
        : c.slug === "soil-growing-media"
        ? Shovel
        : c.slug === "watering-irrigation"
        ? Droplet
        : Wrench,
    palette: c.heroPalette,
  })),
];

export function getRelatedShopCategories(currentHref: string) {
  return shopCategories.filter((c) => c.href !== currentHref);
}
