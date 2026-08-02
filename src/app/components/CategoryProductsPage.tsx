"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { ChevronRight, Heart } from "lucide-react";
import { useCart } from "@/app/context/CartContext";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { ImageWithFallbackNext } from "@/app/components/ImageWithFallbackNext";
import { ProductFilter } from "@/app/components/ProductFilter";
import { useCatalogProducts, type CatalogProduct, type BrandKey } from "@/lib/catalog";

const formatINR = (value: number) => new Intl.NumberFormat("en-IN").format(value);

export interface SubNavItem {
  label: string;
  href: string;
  category?: string; // when it matches the active `category` prop, it is highlighted
}

export interface CategoryProductsPageProps {
  brand?: BrandKey;
  category?: string;
  title: string;
  description?: string;
  bannerSrc?: string;
  breadcrumbLabel: string;
  /** Base path products link to, e.g. "/products/silver-jewellery-banglore" → `${base}/${id}` */
  detailBasePath: string;
  collectionSlug: string;
  /** Sticky sub-category navigation; each item links to a dedicated page */
  subNav?: SubNavItem[];
  /** Client-side name search (used by /products?search=) */
  searchQuery?: string;
}

export function CategoryProductsPage({
  brand,
  category,
  title,
  description,
  bannerSrc,
  breadcrumbLabel,
  detailBasePath,
  collectionSlug,
  subNav,
  searchQuery,
}: CategoryProductsPageProps) {
  const { addToCart } = useCart();
  const router = useRouter();
  const { products, loading } = useCatalogProducts({ brand, category });

  const searched = useMemo(() => {
    if (!searchQuery) return products;
    const q = searchQuery.toLowerCase();
    return products.filter(
      (p) => p.name.toLowerCase().includes(q) || (p.category || "").toLowerCase().includes(q)
    );
  }, [products, searchQuery]);

  const [filteredProducts, setFilteredProducts] = useState<CatalogProduct[]>([]);
  useEffect(() => {
    setFilteredProducts(searched);
  }, [searched]);

  const handleBuyNow = (product: CatalogProduct, e?: React.MouseEvent) => {
    e?.stopPropagation();
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      originalPrice: product.originalPrice,
      image: product.image,
      collection: product.category,
      collectionSlug,
    });
    toast.success(`${product.name} added to cart! Redirecting to checkout...`);
    setTimeout(() => router.push("/checkout"), 1000);
  };

  const handleProductClick = (id: string) => router.push(`${detailBasePath}/${id}`);

  const handleSortChange = (sort: string) => {
    const sorted = [...searched];
    if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
    else if (sort === "discount")
      sorted.sort((a, b) => {
        const da = a.originalPrice ? (a.originalPrice - a.price) / a.originalPrice : 0;
        const db = b.originalPrice ? (b.originalPrice - b.price) / b.originalPrice : 0;
        return db - da;
      });
    setFilteredProducts(sorted);
  };

  const handlePriceRangeChange = (range: string) => {
    const [min, max] = range.split("-").map((v) => (v === "+" ? Infinity : parseInt(v.replace("+", ""))));
    setFilteredProducts(
      searched.filter((p) => (max === Infinity ? p.price >= min : p.price >= min && p.price <= max))
    );
  };

  const handleMaterialChange = (material: string) => {
    setFilteredProducts(searched.filter((p) => p.category.toLowerCase().includes(material)));
  };

  const handleWeightChange = (weight: string) => {
    const [min, max] = weight.split("-").map((v) => (v === "+" ? Infinity : parseFloat(v)));
    setFilteredProducts(
      searched.filter((p) => {
        if (!p.weight) return false;
        const w = parseFloat(p.weight.replace(/[^0-9.]/g, ""));
        return max === Infinity ? w >= min : w >= min && w <= max;
      })
    );
  };

  const handleDiscountChange = () => {
    setFilteredProducts(searched.filter((p) => p.originalPrice !== undefined));
  };

  const handleClearFilters = () => setFilteredProducts(searched);

  return (
    <main className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center gap-2 text-sm text-gray-600">
            <Link href="/" className="hover:text-[#E92247] transition-colors">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900 font-medium">{breadcrumbLabel}</span>
          </nav>
        </div>
      </div>

      {/* Hero */}
      <div className="relative bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100 py-16 md:py-24 overflow-hidden">
        {bannerSrc && (
          <div className="absolute inset-0">
            <ImageWithFallbackNext src={bannerSrc} alt={title} fill className="object-cover" />
            <div className="absolute inset-0 bg-black/40" />
          </div>
        )}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className={`text-4xl md:text-5xl lg:text-6xl font-serif mb-4 ${bannerSrc ? "text-white drop-shadow" : "text-gray-900"}`}>{title}</h1>
          {description && (
            <p className={`text-lg max-w-2xl mx-auto ${bannerSrc ? "text-white/90 drop-shadow" : "text-gray-600"}`}>{description}</p>
          )}
        </div>
      </div>

      {/* Sticky sub-category nav */}
      {subNav && subNav.length > 0 && (
        <div className="bg-white/95 backdrop-blur border-b border-gray-200 sticky top-0 z-30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <div className="flex items-center gap-3 md:gap-4 overflow-x-auto no-scrollbar">
              {subNav.map((item) => {
                const active = !!item.category && item.category === category;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`whitespace-nowrap px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                      active
                        ? "bg-[#E92247] text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-[#E92247] hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Products */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
          <ProductFilter
            onSortChange={handleSortChange}
            onPriceRangeChange={handlePriceRangeChange}
            onMaterialChange={handleMaterialChange}
            onWeightChange={handleWeightChange}
            onDiscountChange={handleDiscountChange}
            onClearFilters={handleClearFilters}
          />

          <div className="flex-1">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-serif text-gray-900">
                {loading ? "Loading products…" : `Showing ${filteredProducts.length} items`}
              </h2>
            </div>

            {!loading && filteredProducts.length === 0 && (
              <p className="text-gray-500">No products available in this category right now.</p>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  onClick={() => handleProductClick(product.id)}
                  className="group bg-white overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col cursor-pointer"
                >
                  <div className="relative aspect-square overflow-hidden bg-gray-100 flex-shrink-0">
                    <ImageWithFallbackNext src={product.image} alt={product.name} fill className="object-cover transition-transform duration-500 group-hover:scale-110" />
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                      <button
                        onClick={(e) => e.stopPropagation()}
                        className="w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-gray-600 hover:text-[#E92247] transition-colors"
                        title="Add to Wishlist"
                      >
                        <Heart className="w-5 h-5" />
                      </button>
                    </div>
                    {product.category && (
                      <div className="absolute top-4 left-4">
                        <span className="bg-gray-800 text-white px-3 py-1 rounded-full text-xs font-medium">{product.category}</span>
                      </div>
                    )}
                  </div>
                  <div className="p-5 flex flex-col flex-grow">
                    <h3 className="font-serif text-lg text-gray-900 mb-2 group-hover:text-[#E92247] transition-colors">{product.name}</h3>
                    <div className="flex items-center gap-3 text-xs text-gray-400 mb-3">
                      <span>{product.weight}</span>
                      {product.purity && (<><span>•</span><span>{product.purity}</span></>)}
                    </div>
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-xl font-bold text-[#E92247]">₹{formatINR(product.price)}</span>
                      {product.originalPrice && (
                        <span className="text-sm text-gray-400 line-through">₹{formatINR(product.originalPrice)}</span>
                      )}
                    </div>
                    <div className="flex gap-2 mt-auto">
                      <button
                        onClick={(e) => handleBuyNow(product, e)}
                        className="flex-1 bg-[#E92247] text-white py-2 rounded-xl hover:bg-[#d11f3f] transition-colors font-medium text-sm"
                      >
                        Buy Now
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
