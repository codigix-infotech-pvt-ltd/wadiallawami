import type { LucideIcon } from "lucide-react";
import { productPdfs } from "@/lib/catalogPdfs";
import {
  Amphora,
  Sprout,
  Flower2,
  Package,
  Layers,
  Droplet,
  Wrench,
  Scissors,
  Shovel,
  Leaf,
  Boxes,
  Hammer,
} from "lucide-react";

/**
 * Front-page ("featured") products per category page, from the designer's
 * "Front Page Products by Category" sheet. Everything else stays in the category PDF
 * behind the "Explore More" button.
 *
 * Photos: drop a file named `<id>.webp` (or .jpg/.jpeg/.png) into
 *   public/images/products/<category-slug>/
 * and it is picked up automatically at build time. Until then a styled placeholder shows.
 */

export interface FeaturedProduct {
  /** Photo file name (without extension) and React key. */
  id: string;
  /** Tile name shown on the card. */
  name: string;
  /** Product as written in the stock list. */
  spec: string;
  icon: LucideIcon;
  palette: string;
}

export interface FeaturedGroup {
  /** Sub-heading above the group (omit for a single ungrouped grid). */
  title?: string;
  items: FeaturedProduct[];
}

export interface FeaturedCategory {
  /** Public path of the category PDF (opened by Explore More). */
  pdf: string;
  groups: FeaturedGroup[];
  /** All products of the category are already on the page (Soil). */
  showsAll?: boolean;
  /**
   * Existing site photos used on the cards until real product photos are added
   * (cycled by tile position). A real photo at public/images/products/<slug>/<id>.webp wins.
   */
  fallbackImages: string[];
}

export const featuredProducts: Record<string, FeaturedCategory> = {
  "pots-planters": {
    pdf: productPdfs["pots-planters"],
    fallbackImages: ["/images/category_pots.webp", "/images/space_balcony_oasis.webp", "/images/space_majlis_courtyard.jpg", "/images/space_rooftop_garden.jpg", "/images/space_heritage_corner.jpg", "/images/space_indoor_sanctuary.webp", "/images/space_villa_garden.webp"],
    groups: [
      {
        items: [
          { id: "diamond-planter", name: "Diamond Planter (Ceramic)", spec: "81831 Diamond Planter, S1 to S5", icon: Amphora, palette: "clay" },
          { id: "datin-jar", name: "Datin Jar (Glazed Ceramic)", spec: "Datin Jar Large, blue and brown", icon: Amphora, palette: "water" },
          { id: "plastiken-round-pot", name: "Round Pot, Plastiken", spec: "Plastiken 7318 Round Pot, 4 colours", icon: Amphora, palette: "forest" },
          { id: "hidro-self-watering", name: "Self-Watering Pot, Hidro", spec: "Plastiken 4122, 4126, 4132 Hidro Self Watering Pot", icon: Droplet, palette: "water" },
          { id: "fenice-terracotta", name: "Fenice Terracotta-Colour Pot", spec: "FE19TC to FE37TC Fenice Terracotta Pot", icon: Amphora, palette: "clay" },
          { id: "teku-hanging-basket", name: "Hanging Basket Pot, TEKU", spec: "TEKU MAL 25+MHB38 Hanging, many colours", icon: Flower2, palette: "bloom" },
          { id: "mastelli-heavy-duty", name: "Mastelli Heavy Duty Pot", spec: "Mastelli Heavy Duty Pot with Handle, 35 to 160 L", icon: Boxes, palette: "soil" },
        ],
      },
    ],
  },

  "seeds-propagation": {
    pdf: productPdfs["seeds-propagation"],
    fallbackImages: ["/images/category_seeds.webp", "/images/space_kitchen_garden.jpg", "/images/nursery_greenhouse.webp", "/images/nursery_conditioning_clean.jpg", "/images/about_heritage_nursery.webp", "/images/space_rooftop_garden.jpg"],
    groups: [
      {
        title: "Vegetable Seeds",
        items: [
          { id: "tomato-rakshita", name: "Tomato F1 (Rakshita)", spec: "Indam Rakshita Tomato F1", icon: Sprout, palette: "moss" },
          { id: "cucumber-swadisht", name: "Cucumber F1 (Swadisht)", spec: "Indam Swadisht Cucumber F1", icon: Sprout, palette: "forest" },
          { id: "okra-9821", name: "Okra (OP)", spec: "Indam 9821 Okra OP", icon: Sprout, palette: "moss" },
        ],
      },
      {
        title: "Flower Seeds",
        items: [
          { id: "marigold", name: "Marigold", spec: "Biocarve African Marigold and French Marigold", icon: Flower2, palette: "clay" },
          { id: "petunia", name: "Petunia", spec: "Biocarve Petunia", icon: Flower2, palette: "bloom" },
          { id: "zinnia", name: "Zinnia", spec: "Biocarve Zinnia Elegans", icon: Flower2, palette: "bloom" },
          { id: "vinca", name: "Vinca", spec: "Biocarve Vinca", icon: Flower2, palette: "bloom" },
          { id: "sunflower-teddy-bear", name: "Sunflower Teddy Bear", spec: "Biocarve Sunflower Teddy Bear", icon: Flower2, palette: "sand" },
        ],
      },
      {
        title: "Other Products",
        items: [
          { id: "seedling-tray-72", name: "Seedling Tray, 72 cells", spec: "Seedling Tray 72H", icon: Layers, palette: "soil" },
          { id: "seedling-tray-50", name: "Seedling Tray, 50 cells", spec: "Seedling Tray 50H", icon: Layers, palette: "soil" },
          { id: "carry-pot", name: "Carry Pot", spec: "SP 160TC Carry Pot", icon: Package, palette: "clay" },
          { id: "basil-herb-seeds", name: "Herb Seeds (Basil)", spec: "Biocarve Basil Green", icon: Leaf, palette: "forest" },
          { id: "watermelon", name: "Watermelon", spec: "Indam Patanegra Watermelon F1, Sumo Watermelon F1", icon: Sprout, palette: "moss" },
        ],
      },
    ],
  },

  "soil-growing-media": {
    pdf: productPdfs["soil-growing-media"],
    fallbackImages: ["/images/category_soil.webp", "/images/space_kitchen_garden.jpg", "/images/about_heritage_nursery.webp", "/images/hero_oman_garden.webp", "/images/nursery_conditioning_clean.jpg", "/images/space_villa_garden.webp", "/images/space_heritage_corner.jpg", "/images/nursery_greenhouse.webp", "/images/space_privacy_hedge.jpg"],
    showsAll: true,
    groups: [
      {
        items: [
          { id: "bulrush-potting-substrate", name: "Bulrush Potting Substrate", spec: "20 L, 40 L, 80 L", icon: Layers, palette: "soil" },
          { id: "bulrush-pindstrup-peat-moss", name: "Bulrush Pindstrup Fine Peat Moss", spec: "320 L", icon: Layers, palette: "soil" },
          { id: "hako-potting-substrate", name: "HAKO Potting Substrate", spec: "10 L, 20 L, 50 L, 80 L", icon: Layers, palette: "soil" },
          { id: "hydro-korrels", name: "Hydro Korrels (Hydro Stone)", spec: "40 L bag", icon: Boxes, palette: "water" },
          { id: "perlite", name: "Perlite", spec: "Gulf Agro Perlite 35 L, 100 L", icon: Boxes, palette: "sand" },
          { id: "floratorf-peat-moss", name: "Floratorf Peat Moss", spec: "Floragard 0-10 mm, 250 L", icon: Layers, palette: "soil" },
          { id: "floragard-pine-bark", name: "Floragard Pine Bark", spec: "15-25 mm and 25-40 mm, 60 L", icon: Shovel, palette: "clay" },
          { id: "freepeat-peat-moss", name: "Freepeat Peat Moss", spec: "225 L fine, 300 L fertilised, 300 L medium", icon: Layers, palette: "soil" },
          { id: "freepeat-potting-soil", name: "Freepeat Potting Soil", spec: "50 L, 80 L", icon: Shovel, palette: "soil" },
        ],
      },
    ],
  },

  "watering-irrigation": {
    pdf: productPdfs["watering-irrigation"],
    fallbackImages: ["/images/category_irrigation.webp", "/images/space_villa_garden.webp", "/images/hero_oman_garden.webp", "/images/space_privacy_hedge.jpg", "/images/space_kitchen_garden.jpg", "/images/space_rooftop_garden.jpg", "/images/space_majlis_courtyard.jpg"],
    groups: [
      {
        items: [
          { id: "tricoflex-garden-hose", name: "Tricoflex Garden Hose", spec: "Tricoflex green and yellow hose", icon: Droplet, palette: "water" },
          { id: "primable-hose", name: "Primable Hose", spec: "Trico-Primable green and yellow", icon: Droplet, palette: "water" },
          { id: "irriflex-hose", name: "Irriflex Hose", spec: "Trico-Irriflex yellow", icon: Droplet, palette: "sand" },
          { id: "rubvyl-hose", name: "Rubvyl Hose", spec: "Trico-Rubvyl brick red", icon: Droplet, palette: "clay" },
          { id: "spirable-hose", name: "Spirable Hose", spec: "Trico-Spirable 2 in and 3 in", icon: Droplet, palette: "navy" },
          { id: "tricoclair-al-hose", name: "Tricoclair AL Hose", spec: "Trico-Tricoclair AL, 13 to 25 mm", icon: Droplet, palette: "water" },
          { id: "fluorescent-gpl-rubber-hose", name: "Fluorescent and GPL Rubber Hose", spec: "Trico-Fluorescent orange, Trico-GPL orange rubber hose", icon: Droplet, palette: "clay" },
        ],
      },
    ],
  },

  "garden-care-tools": {
    pdf: productPdfs["garden-care-tools"],
    fallbackImages: ["/images/category_tools.webp", "/images/space_heritage_corner.jpg", "/images/space_kitchen_garden.jpg", "/images/space_rooftop_garden.jpg", "/images/space_privacy_hedge.jpg", "/images/space_villa_garden.webp", "/images/nursery_conditioning_clean.jpg"],
    groups: [
      {
        items: [
          { id: "secateurs", name: "Secateurs (Pruning Shear)", spec: "JSP Secateur with Sleeve 8 in, JSP Pruning Shear", icon: Scissors, palette: "forest" },
          { id: "heavy-hedge-shear", name: "Heavy Hedge Shear", spec: "JSP Heavy Hedge Shear 12 in", icon: Scissors, palette: "moss" },
          { id: "garden-rake", name: "Garden Rake", spec: "JSP Garden Rake 14 and 12 teeth, JSP Leaf Rake", icon: Hammer, palette: "clay" },
          { id: "polyamix-plant-food", name: "Polyamix All Purpose Plant Food", spec: "Polyamix and Anorel All Purpose Plant Food", icon: Leaf, palette: "forest" },
          { id: "fish-liquid-fertiliser", name: "Fish Liquid Fertiliser", spec: "Fish Liquid Fertilizer 1 L to 20 L", icon: Droplet, palette: "water" },
          { id: "takiron-steel-stakes", name: "Takiron Steel Stakes", spec: "Takiron Stake, all sizes", icon: Wrench, palette: "navy" },
          { id: "shade-net", name: "Shade Net", spec: "Olive Green, Export Black, Mono Filament", icon: Layers, palette: "moss" },
        ],
      },
    ],
  },
};
