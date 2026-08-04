"use client";

import { useEffect, useState } from "react";
import { getImageUrl } from "@/lib/api";

// Brand _ids in the productolds collection (myliya-db)
export const BRAND_IDS = {
  diamond: "6a13924635f86509e69317f9", // Amuliya Diamonds
  silver: "6a1393a235f86509e6931813", // Muliya Silveriya
  gold: "6a1393cb35f86509e6931815", // Nithya 18k Jewellery Series
  antique: "6a13925835f86509e69317fb", // Mahathi Antique Collection
  pouranik: "6a13926d35f86509e69317fd", // Pouranik Collection
  mangalsutra: "6a1393f135f86509e6931817", // Mangalsutra Collection
} as const;

export type BrandKey = keyof typeof BRAND_IDS;

// Raw product shape returned by /api/product/allProduct
export interface DbProduct {
  _id: string;
  name?: string;
  description?: string;
  amount?: number;
  offeramount?: number;
  images?: string[];
  color?: string;
  weight?: string;
  dimensions?: string;
  sku?: string;
  availability?: string;
  qty?: number;
  isActive?: boolean;
  category?: string;
  brand_id?: string;
  category_id?: string;
  lang?: string;
  material?: string;
  gold_weight?: string;
  stone_weight?: string;
  linkedSku?: string;
  linked_sku?: string;
}

// Normalized shape the storefront pages consume
export interface CatalogProduct {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  images: string[];
  category: string; // DB category (Rings, Necklace, ...) — also used as subcategory grouping key
  subcategory: string;
  description: string;
  details?: string[];
  weight?: string;
  purity?: string;
  sku?: string;
  availability?: string;
  material?: string;
  goldWeight: number;
  stoneWeight: number;
  linkedSku?: string;
}

const PLACEHOLDER = "/images/ring1.png";

const PURITY_BY_BRAND: Record<string, string> = {
  [BRAND_IDS.diamond]: "18K",
  [BRAND_IDS.gold]: "18K",
  [BRAND_IDS.silver]: "925 Silver",
  [BRAND_IDS.antique]: "22K",
};

export function mapDbProduct(doc: DbProduct): CatalogProduct {
  const price = Number(doc.amount) || 0;
  const offer = Number(doc.offeramount) || 0;
  const firstImage = doc.images && doc.images.length > 0 ? getImageUrl(doc.images[0]) : "";
  return {
    id: doc._id,
    name: doc.name || doc.sku || "Product",
    price,
    // treat offeramount as original/strike-through price only when it's higher than the selling price
    originalPrice: offer > price ? offer : undefined,
    image: firstImage || PLACEHOLDER,
    images: (doc.images || []).map((i) => getImageUrl(i)).filter(Boolean),
    category: doc.category || "",
    subcategory: doc.category || "",
    description: doc.description || "",
    weight: doc.weight ? `${doc.weight} grams` : undefined,
    purity: doc.brand_id ? PURITY_BY_BRAND[doc.brand_id] : undefined,
    sku: doc.sku,
    availability: doc.availability,
    material: doc.material,
    goldWeight: Number(doc.gold_weight) || 0,
    stoneWeight: Number(doc.stone_weight) || 0,
    linkedSku: doc.linkedSku || doc.linked_sku || undefined,
  };
}

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "/api";

export interface UseCatalogOptions {
  brand?: BrandKey; // omit for all brands (e.g. /products)
  category?: string; // exact DB category, e.g. "Rings"; omit for whole brand
  lang?: string; // defaults to "1"
}

export function buildCatalogUrl({ brand, category, lang = "1" }: UseCatalogOptions): string {
  const params = new URLSearchParams();
  if (brand) params.set("brand_id", BRAND_IDS[brand]);
  if (category) params.set("category", category);
  if (lang) params.set("lang", lang);
  return `${API_BASE}/product/allProduct?${params.toString()}`;
}

export interface UseCatalogResult {
  products: CatalogProduct[];
  loading: boolean;
  error: string | null;
}

/**
 * Fetches products for a brand (and optional category) from the live API and
 * returns them normalized for the storefront pages.
 */
export function useCatalogProducts(options: UseCatalogOptions): UseCatalogResult {
  const [products, setProducts] = useState<CatalogProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const url = buildCatalogUrl(options);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    fetch(url)
      .then((r) => r.json())
      .then((data) => {
        if (!active) return;
        const list: DbProduct[] = data?.products || [];
        setProducts(list.filter((p) => p.isActive !== false).map(mapDbProduct));
      })
      .catch((e) => {
        if (!active) return;
        setError(e?.message || "Failed to load products");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [url]);

  return { products, loading, error };
}
