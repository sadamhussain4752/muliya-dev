import Image from "next/image";
import Link from "next/link";
import { collections, formatPrice } from "@/app/data/collections";
import { ChevronRight, Sparkles } from "lucide-react";
import { metadataForPath, seo } from "@/app/seo";
import { BRAND_COLLECTIONS, BRAND_COLLECTION_BY_SLUG } from "@/lib/brandCollections";

export const metadata = metadataForPath("/collections/");

export default function CollectionsPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center gap-2 text-sm text-gray-600">
            <Link href="/" className="hover:text-[#E92247] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-[#E92247] font-medium">Collections</span>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-amber-50 via-white to-purple-50 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-[#E92247]" />
            <span className="text-sm font-medium text-[#E92247] uppercase tracking-wider">
              Exclusive Collections
            </span>
            <Sparkles className="w-5 h-5 text-[#E92247]" />
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-gray-900 mb-6">
            {seo["/collections/"].h1}
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Each collection tells a unique story. From antique heritage pieces to contemporary designs, 
            find the perfect jewellery that resonates with your style.
          </p>
        </div>
      </section>

      {/* Signature Brand Collections */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-serif text-gray-900 mb-2">Signature Collections</h2>
            <p className="text-gray-600">Jewellery for every generation and every occasion.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {BRAND_COLLECTIONS.map((bc) => (
              <Link
                key={bc.slug}
                href={`/collections/${bc.slug}`}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={bc.image}
                    alt={bc.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-xl font-serif text-white mb-0.5">{bc.title}</h3>
                    <p className="text-white/80 text-xs">{bc.subtitle}</p>
                  </div>
                </div>
                <div className="p-5">
                  <p className="text-gray-600 text-sm line-clamp-2 mb-4">{bc.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-[#E92247] font-medium text-sm group-hover:underline">View Collection</span>
                    <ChevronRight className="w-5 h-5 text-[#E92247] group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

  

      {/* Call to Action */}
      <section className="py-12 md:py-16 bg-white border-t border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-serif text-gray-900 mb-4">
            Can&apos;t Find What You&apos;re Looking For?
          </h2>
          <p className="text-gray-600 mb-8">
            Our experts can help you find the perfect piece or create a custom design just for you.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#E92247] text-white px-8 py-3 rounded-full font-medium hover:bg-[#d11f3f] transition-colors"
            >
              Contact Us
            </Link>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 border-2 border-gray-300 text-gray-700 px-8 py-3 rounded-full font-medium hover:border-[#E92247] hover:text-[#E92247] transition-colors"
            >
              Browse All Products
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
