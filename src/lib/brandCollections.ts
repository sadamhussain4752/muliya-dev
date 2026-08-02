import type { BrandKey } from "@/lib/catalog";
import type { SubNavItem } from "@/app/components/CategoryProductsPage";

export interface BrandCollection {
  slug: string;
  brand: BrandKey;
  title: string;
  subtitle: string;
  description: string;
  image: string;
}

// Each brand is presented as a "Collection". The detail page shows ALL of that
// brand's products (via CategoryProductsPage), or a "not available" message when empty.
export const BRAND_COLLECTIONS: BrandCollection[] = [
  {
    slug: "amuliya",
    brand: "diamond",
    title: "Amuliya Diamonds",
    subtitle: "Exquisite Diamond Craftsmanship",
    description: "Explore the complete Amuliya Diamonds collection — brilliant, certified diamond jewellery for every occasion.",
    image: "/images/Amuliya-s.png",
  },
  {
    slug: "mahathi",
    brand: "antique",
    title: "Mahathi Antique Collection",
    subtitle: "Timeless Antique Designs",
    description: "Heritage-inspired antique jewellery crafted for the modern queen. Browse the full Mahathi collection.",
    image: "/images/Mahathi - s.png",
  },
  {
    slug: "muliya-silveriya",
    brand: "silver",
    title: "Muliya Silveriya",
    subtitle: "Premium Silver Jewellery",
    description: "Discover the entire Muliya Silveriya range of sterling silver necklaces, earrings, bracelets, pendants and bangles.",
    image: "/category/Gemini_Generated_Image_uacnh2uacnh2uacn (10).png",
  },
  {
    slug: "nithya-18k",
    brand: "gold",
    title: "Nithya 18k Jewellery Series",
    subtitle: "Everyday Elegance in 18k Gold",
    description: "The complete Nithya 18k gold jewellery series — everyday elegance crafted in fine 18-karat gold.",
    image: "/images/nithya.png",
  },
];

export const BRAND_COLLECTION_BY_SLUG: Record<string, BrandCollection> = Object.fromEntries(
  BRAND_COLLECTIONS.map((c) => [c.slug, c])
);

export const BRAND_COLLECTION_SUBNAV: SubNavItem[] = BRAND_COLLECTIONS.map((c) => ({
  label: c.title,
  href: `/collections/${c.slug}`,
}));
