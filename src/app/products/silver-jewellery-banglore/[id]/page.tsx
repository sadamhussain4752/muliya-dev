"use client";

import Link from "next/link";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { ChevronRight, ShoppingCart, Heart, Share2, Truck, Shield, RefreshCw, Check } from "lucide-react";
import { useCart } from "@/app/context/CartContext";
import { toast } from "sonner";
import { useState } from "react";
import { useCatalogProducts, type CatalogProduct } from "@/lib/catalog";
import { MetalPriceToggle } from "@/app/components/MetalPriceToggle";
import { ProductBreakdown } from "@/app/components/ProductBreakdown";

type Product = CatalogProduct & { details?: string[] };


export default function SilverProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [activePrice, setActivePrice] = useState(0);
  const { products, loading } = useCatalogProducts({ brand: "silver" });

  const product = products.find((p) => p.id === params.id);

  if (loading && !product) {
    return (
      <main className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#E92247] mx-auto mb-4" />
          <p className="text-gray-600">Loading product…</p>
        </div>
      </main>
    );
  }

  if (!product) {
    return (
      <main className="min-h-screen bg-white">
        <div className="max-w-7xl mx-auto px-4 py-16 text-center">
          <h1 className="text-2xl font-serif text-gray-900 mb-4">Product Not Found</h1>
          <p className="text-gray-600 mb-6">The silver product you're looking for doesn't exist.</p>
          <Link href="/products/silver-jewellery-banglore" className="text-[#E92247] hover:underline">← Back to Silver Collection</Link>
        </div>
      </main>
    );
  }

  const handleAddToCart = () => {
    addToCart({ 
      id: product.id, 
      name: product.name, 
      price: activePrice || product.price, 
      originalPrice: product.originalPrice, 
      image: product.image, 
      collection: product.category, 
      collectionSlug: "silver-jewellery-banglore" 
    });
    toast.success(`${product.name} added to cart!`);
  };

  const handleBuyNow = () => {
    addToCart({ 
      id: product.id, 
      name: product.name, 
      price: activePrice || product.price, 
      originalPrice: product.originalPrice, 
      image: product.image, 
      collection: product.category, 
      collectionSlug: "silver-jewellery-banglore" 
    });
    toast.success(`${product.name} added to cart! Redirecting to checkout...`);
    setTimeout(() => {
      router.push("/checkout");
    }, 1000);
  };

  const discount = product.originalPrice ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;

  return (
    <main className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center gap-2 text-sm text-gray-600">
            <Link href="/" className="hover:text-[#E92247] transition-colors">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <Link href="/products/silver-jewellery-banglore" className="hover:text-[#E92247] transition-colors">Silver</Link>
            <ChevronRight className="w-4 h-4" />
            <Link href={`/products/silver-jewellery-banglore#${product.subcategory.toLowerCase()}`} className="hover:text-[#E92247] transition-colors">{product.subcategory}</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900 font-medium truncate">{product.name}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="relative aspect-square bg-gray-100 rounded-2xl overflow-hidden">
              <Image 
                src={product.image} 
                alt={product.name} 
                fill 
                className="object-cover" 
                priority 
              />
              {discount > 0 && (
                <div className="absolute top-4 left-4 bg-[#E92247] text-white px-3 py-1 rounded-full text-sm font-medium">
                  {discount}% OFF
                </div>
              )}
            </div>
            <div className="grid grid-cols-4 gap-3">
              {(product.images.length > 0 ? product.images : [product.image]).map((img, i) => (
                <div
                  key={i}
                  className="relative aspect-square bg-gray-100 rounded-lg overflow-hidden cursor-pointer hover:ring-2 hover:ring-[#E92247] transition-all"
                >
                  <Image
                    src={img}
                    alt={`${product.name} view ${i + 1}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[#E92247] text-sm font-medium">{product.category}</span>
                <span className="text-gray-400">•</span>
                <Link href={`/products/silver-jewellery-banglore#${product.subcategory.toLowerCase()}`} className="text-gray-500 text-sm hover:text-[#E92247] transition-colors">{product.subcategory}</Link>
              </div>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-serif text-gray-900">{product.name}</h1>
              <p className="text-gray-600 mt-2">{product.description}</p>
            </div>

            {/* Price */}
            <MetalPriceToggle
              goldWeight={product.goldWeight}
              stoneWeight={product.stoneWeight}
              basePrice={product.price}
              material={product.material}
              linkedSku={product.linkedSku}
              originalPrice={product.originalPrice}
              onPriceChange={setActivePrice}
            />

            {/* Specifications */}
            <div className="grid grid-cols-2 gap-4 py-4 border-y border-gray-200">
              <div>
                <span className="text-sm text-gray-500">Weight</span>
                <p className="font-medium text-gray-900">{product.weight}</p>
              </div>
              <div>
                <span className="text-sm text-gray-500">Purity</span>
                <p className="font-medium text-gray-900">{product.purity}</p>
              </div>
            </div>

            {/* Quantity */}
            <div>
              <label className="text-sm font-medium text-gray-900">Quantity</label>
              <div className="flex items-center gap-3 mt-2">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))} 
                  className="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center hover:border-[#E92247] transition-colors"
                >
                  -
                </button>
                <span className="w-12 text-center font-medium">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)} 
                  className="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center hover:border-[#E92247] transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4">
              <button 
                onClick={handleBuyNow} 
                className="flex-1 flex items-center justify-center gap-2 bg-[#E92247] text-white py-4 rounded-xl hover:bg-[#c91a3d] transition-colors font-medium"
              >
                Buy Now
              </button>
              <button className="w-14 h-14 border-2 border-gray-200 rounded-xl flex items-center justify-center text-gray-600 hover:border-[#E92247] hover:text-[#E92247] transition-colors">
                <Heart className="w-6 h-6" />
              </button>
              <button className="w-14 h-14 border-2 border-gray-200 rounded-xl flex items-center justify-center text-gray-600 hover:border-[#E92247] hover:text-[#E92247] transition-colors">
                <Share2 className="w-6 h-6" />
              </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 pt-6">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Truck className="w-5 h-5 text-[#E92247]" />
                <span>Free Shipping</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Shield className="w-5 h-5 text-[#E92247]" />
                <span>925 Certified</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <RefreshCw className="w-5 h-5 text-[#E92247]" />
                <span>Easy Returns</span>
              </div>
            </div>
          </div>
        </div>

        {/* Price Breakup */}
        <ProductBreakdown product={product} />
      </div>
    </main>
  );
}
