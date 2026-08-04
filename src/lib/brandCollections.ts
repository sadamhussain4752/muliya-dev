import type { BrandKey } from "@/lib/catalog";
import type { SubNavItem } from "@/app/components/CategoryProductsPage";

export interface BrandCollection {
  slug: string; // primary/canonical slug (matches brand-name → slug on the homepage)
  aliases: string[]; // other slugs that resolve to this collection
  brand: BrandKey;
  title: string;
  subtitle: string;
  description: string;
  image: string;
}

// Each brand is presented as a "Collection". The detail page shows ALL of that
// brand's live products (via CategoryProductsPage), or a "not available" message when empty.
export const BRAND_COLLECTIONS: BrandCollection[] = [
  {
    slug: "amuliya-diamonds", aliases: ["amuliya"], brand: "diamond",
    title: "Amuliya Diamonds", subtitle: "Exquisite Diamond Craftsmanship",
    description: "Explore the complete Amuliya Diamonds collection — brilliant, certified diamond jewellery for every occasion.",
    image: "/images/sector/Amulya.jpg.jpeg",
  },
  {
    slug: "mahathi-antique-collection", aliases: ["mahathi", "mahathi-antique"], brand: "antique",
    title: "Mahathi Antique Collection", subtitle: "Timeless Antique Designs",
    description: "Heritage-inspired antique jewellery crafted for the modern queen. Browse the full Mahathi collection.",
    image: "/images/sector/Mahathi.png",
  },
  {
    slug: "pouranik-collection", aliases: ["pouranik"], brand: "pouranik",
    title: "Pouranik Collection", subtitle: "Heritage-Inspired Pieces",
    description: "Timeless heritage-inspired jewellery from the Pouranik Collection.",
    image: "/images/sector/Pouranik.png",
  },
  {
    slug: "muliya-silveriya", aliases: ["silveriya", "silver"], brand: "silver",
    title: "Muliya Silveriya", subtitle: "Premium Silver Jewellery",
    description: "Discover the entire Muliya Silveriya range of sterling silver necklaces, earrings, bracelets, pendants and bangles.",
    image: "/images/sector/Silverio_2.png",
  },
  {
    slug: "nithya-18k-jewellery-series", aliases: ["nithya-18k", "nithya"], brand: "gold",
    title: "Nithya 18k Jewellery Series", subtitle: "Everyday Elegance in 18k Gold",
    description: "The complete Nithya 18k gold jewellery series — everyday elegance crafted in fine 18-karat gold.",
    image: "/images/sector/Nithiya.png",
  },
  {
    slug: "mangalsutra-collection", aliases: ["mangalsutra"], brand: "mangalsutra",
    title: "Mangalsutra Collection", subtitle: "Sacred Bonds, Beautiful Designs",
    description: "Sacred and beautifully crafted mangalsutras from the Mangalsutra Collection.",
    image: "/images/sector/Mangalsutra.png",
  },
];

export const BRAND_COLLECTION_BY_SLUG: Record<string, BrandCollection> = Object.fromEntries(
  BRAND_COLLECTIONS.flatMap((c) => [c.slug, ...c.aliases].map((s) => [s, c]))
);

export const BRAND_COLLECTION_SUBNAV: SubNavItem[] = BRAND_COLLECTIONS.map((c) => ({
  label: c.title,
  href: `/collections/${c.slug}`,
}));
