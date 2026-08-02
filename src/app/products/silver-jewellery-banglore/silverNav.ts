import type { SubNavItem } from "@/app/components/CategoryProductsPage";

// Where silver product cards link for their detail view (canonical spelling)
export const SILVER_DETAIL_BASE = "/products/silver-jewellery-bangalore";
export const SILVER_COLLECTION_SLUG = "silver-jewellery-banglore";
export const SILVER_BANNER = "/category/Gemini_Generated_Image_uacnh2uacnh2uacn (10).png";

// Sticky sub-category navigation shared by all silver pages.
// `category` matches the DB category so the active chip is highlighted.
export const SILVER_SUBNAV: SubNavItem[] = [
  { label: "All Silver", href: "/products/silver-jewellery-bangalore" },
  { label: "Necklaces", href: "/products/silver-necklace-bangalore", category: "Necklace" },
  { label: "Earrings", href: "/products/silver-earrings-bangalore", category: "Earrings" },
  { label: "Bracelets", href: "/products/silver-bracelet-bangalore", category: "Bracelet" },
  { label: "Pendants", href: "/products/silver-pendants-bangalore", category: "Pendants" },
  { label: "Bangles", href: "/products/silver-bangles-bangalore", category: "Bangles" },
];
