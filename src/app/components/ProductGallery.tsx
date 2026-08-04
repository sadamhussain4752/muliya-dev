"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const AUTO_ROTATE_MS = 5000;

export function ProductGallery({
  images,
  alt,
  discount = 0,
}: {
  images: string[];
  alt: string;
  discount?: number;
}) {
  const gallery = images && images.length > 0 ? images : ["/images/ring1.png"];
  const [activeImage, setActiveImage] = useState(0);
  const active = ((activeImage % gallery.length) + gallery.length) % gallery.length;

  // auto-rotate every 5s when there is more than one image
  useEffect(() => {
    if (gallery.length <= 1) return;
    const t = setInterval(() => setActiveImage((i) => i + 1), AUTO_ROTATE_MS);
    return () => clearInterval(t);
  }, [gallery.length]);

  return (
    <div className="space-y-4">
      <div className="relative aspect-square bg-gray-100 rounded-2xl overflow-hidden group">
        {gallery.map((img, i) => (
          <Image
            key={i}
            src={img}
            alt={`${alt} view ${i + 1}`}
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
              onClick={() => setActiveImage((i) => i - 1)}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/80 hover:bg-white shadow flex items-center justify-center text-gray-700 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => setActiveImage((i) => i + 1)}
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
              <Image src={img} alt={`${alt} view ${i + 1}`} fill className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
