"use client";

import Link from "next/link";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { ChevronRight, ChevronLeft, Heart, Share2, Truck, Shield, RefreshCw } from "lucide-react";
import { useCart } from "@/app/context/CartContext";
import { toast } from "sonner";
import { useState, useEffect } from "react";
import { useCatalogProducts } from "@/lib/catalog";
import { MetalPriceToggle } from "@/app/components/MetalPriceToggle";
import { ProductBreakdown } from "@/app/components/ProductBreakdown";

const AUTO_ROTATE_MS = 5000;

const formatINR = (value: number) => new Intl.NumberFormat("en-IN").format(value);

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [activePrice, setActivePrice] = useState(0);
  const { products, loading } = useCatalogProducts({});

  const product = products.find((p) => p.id === params.id);
  const gallery = product ? (product.images.length > 0 ? product.images : [product.image]) : [];

  const [activeImage, setActiveImage] = useState(0);
  // clamp so the index is always valid even if the product/gallery changes
  const active = gallery.length ? ((activeImage % gallery.length) + gallery.length) % gallery.length : 0;

  // auto-rotate the main image every 5s when there is more than one image
  useEffect(() => {
    if (gallery.length <= 1) return;
    const t = setInterval(() => {
      setActiveImage((i) => i + 1);
    }, AUTO_ROTATE_MS);
    return () => clearInterval(t);
  }, [gallery.length]);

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
          <p className="text-gray-600 mb-6">The product you&apos;re looking for doesn&apos;t exist.</p>
          <Link href="/products" className="text-[#E92247] hover:underline">← Back to All Products</Link>
        </div>
      </main>
    );
  }

  const addToCartLine = () =>
    addToCart({
      id: product.id,
      name: product.name,
      price: activePrice || product.price,
      originalPrice: product.originalPrice,
      image: product.image,
      collection: product.category,
      collectionSlug: "products",
    });

  const handleAddToCart = () => {
    addToCartLine();
    toast.success(`${product.name} added to cart!`);
  };

  const handleBuyNow = () => {
    addToCartLine();
    toast.success(`${product.name} added to cart! Redirecting to checkout...`);
    setTimeout(() => router.push("/checkout"), 1000);
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <main className="min-h-screen bg-white">
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center gap-2 text-sm text-gray-600">
            <Link href="/" className="hover:text-[#E92247] transition-colors">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <Link href="/products" className="hover:text-[#E92247] transition-colors">Products</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900 font-medium truncate">{product.name}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          <div className="space-y-4">
            {/* Auto-rotating image carousel (advances every 5s) */}
            <div className="relative aspect-square bg-gray-100 rounded-2xl overflow-hidden group">
              {gallery.map((img, i) => (
                <Image
                  key={i}
                  src={img}
                  alt={`${product.name} view ${i + 1}`}
                  fill
                  loading="eager"
                  className={`object-cover transition-opacity duration-700 ease-in-out ${
                    i === active ? "opacity-100" : "opacity-0"
                  }`}
                />
              ))}
              {discount > 0 && (
                <div className="absolute top-4 left-4 z-10 bg-[#E92247] text-white px-3 py-1 rounded-full text-sm font-medium">
                  {discount}% OFF
                </div>
              )}
              {gallery.length > 1 && (
                <>
                  <button
                    onClick={() => setActiveImage((i) => (i - 1 + gallery.length) % gallery.length)}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/80 hover:bg-white shadow flex items-center justify-center text-gray-700 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setActiveImage((i) => (i + 1) % gallery.length)}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/80 hover:bg-white shadow flex items-center justify-center text-gray-700 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 flex gap-1.5">
                    {gallery.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setActiveImage(i)}
                        aria-label={`Go to image ${i + 1}`}
                        className={`h-2 rounded-full transition-all ${
                          i === active ? "w-4 bg-[#E92247]" : "w-2 bg-white/70 hover:bg-white"
                        }`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
            {gallery.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {gallery.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    aria-label={`View image ${i + 1}`}
                    className={`relative aspect-square bg-gray-100 rounded-lg overflow-hidden ring-2 transition-all ${
                      i === active ? "ring-[#E92247]" : "ring-transparent hover:ring-gray-300"
                    }`}
                  >
                    <Image src={img} alt={`${product.name} view ${i + 1}`} fill className="object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div>
              {product.category && <span className="text-[#E92247] text-sm font-medium">{product.category}</span>}
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-serif text-gray-900">{product.name}</h1>
              {product.description && <p className="text-gray-600 mt-2">{product.description}</p>}
            </div>

            <MetalPriceToggle
              goldWeight={product.goldWeight}
              stoneWeight={product.stoneWeight}
              basePrice={product.price}
              material={product.material}
              linkedSku={product.linkedSku}
              originalPrice={product.originalPrice}
              onPriceChange={setActivePrice}
            />

            <div className="grid grid-cols-2 gap-4 py-4 border-y border-gray-200">
              <div>
                <span className="text-sm text-gray-500">Weight</span>
                <p className="font-medium text-gray-900">{product.weight || "—"}</p>
              </div>
              <div>
                <span className="text-sm text-gray-500">Product Code</span>
                <p className="font-medium text-gray-900">{product.sku || product.id}</p>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-900">Quantity</label>
              <div className="flex items-center gap-3 mt-2">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center hover:border-[#E92247] transition-colors">-</button>
                <span className="w-12 text-center font-medium">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center hover:border-[#E92247] transition-colors">+</button>
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <button onClick={handleAddToCart} className="flex-1 border-2 border-[#E92247] text-[#E92247] py-4 rounded-xl hover:bg-[#E92247] hover:text-white transition-colors font-medium">Add to Cart</button>
              <button onClick={handleBuyNow} className="flex-1 bg-[#E92247] text-white py-4 rounded-xl hover:bg-[#c91a3d] transition-colors font-medium">Buy Now</button>
              <button className="w-14 h-14 border-2 border-gray-200 rounded-xl flex items-center justify-center text-gray-600 hover:border-[#E92247] hover:text-[#E92247] transition-colors"><Heart className="w-6 h-6" /></button>
              <button className="w-14 h-14 border-2 border-gray-200 rounded-xl flex items-center justify-center text-gray-600 hover:border-[#E92247] hover:text-[#E92247] transition-colors"><Share2 className="w-6 h-6" /></button>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-6">
              <div className="flex items-center gap-2 text-sm text-gray-600"><Truck className="w-5 h-5 text-[#E92247]" /><span>Free Shipping</span></div>
              <div className="flex items-center gap-2 text-sm text-gray-600"><Shield className="w-5 h-5 text-[#E92247]" /><span>Certified</span></div>
              <div className="flex items-center gap-2 text-sm text-gray-600"><RefreshCw className="w-5 h-5 text-[#E92247]" /><span>Easy Returns</span></div>
            </div>
          </div>
        </div>

        <ProductBreakdown product={product} />
      </div>
    </main>
  );
}
