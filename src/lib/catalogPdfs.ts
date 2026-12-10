/**
 * Single source of truth for every PDF catalogue.
 *   public/PDF/products/  -> shop product categories
 *   public/PDF/nursery/   -> nursery plant categories
 */
export const productPdfs: Record<string, string> = {
  "pots-planters": "/PDF/products/WAL_Products_Pots_Planters.pdf",
  "seeds-propagation": "/PDF/products/WAL_Products_Seeds_Propagation.pdf",
  "soil-growing-media": "/PDF/products/WAL_Products_Soil_Growing_Media.pdf",
  "watering-irrigation": "/PDF/products/WAL_Products_Watering_Irrigation.pdf",
  "garden-care-tools": "/PDF/products/WAL_Products_Garden_Care_Tools.pdf",
};

export const nurseryPdfs = {
  all: "/PDF/nursery/WAL_Nursery_All_Plants.pdf",
  palms: "/PDF/nursery/WAL_Nursery_01_Palms.pdf",
  ornamental: "/PDF/nursery/WAL_Nursery_02_Ornamental.pdf",
  indoor: "/PDF/nursery/WAL_Nursery_03_Indoor.pdf",
  flowering: "/PDF/nursery/WAL_Nursery_04_Flowering.pdf",
  fruit: "/PDF/nursery/WAL_Nursery_05_Fruit.pdf",
  shrubs: "/PDF/nursery/WAL_Nursery_06_Shrubs_Groundcovers.pdf",
  seasonal: "/PDF/nursery/WAL_Nursery_07_Seasonal.pdf",
  cacti: "/PDF/nursery/WAL_Nursery_08_Cacti_Nursery_Stock.pdf",
} as const;
