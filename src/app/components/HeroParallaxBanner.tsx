"use client";

import { useState, useEffect } from "react";
import { ImageBannerSwiper } from "@/app/components/ImageBannerSwiper";

const STATIC_IMAGES = [
  "/images/new_banner/Artboard 1 copy 3.png",
  "/images/new_banner/Artboard 1 copy 5.jpg",
  "/images/new_banner/Artboard 1 copy 6.jpg",
  "/images/new_banner/Artboard 1 copy.jpg",
  "/images/new_banner/Artboard 2 copy.jpg",
  "/images/new_banner/Artboard 2.jpg",
  "/images/new_banner/World Record.jpg",
];

function getBannerImageUrl(path?: string | null): string {
  if (!path) return "";
  if (/^https?:\/\//i.test(path)) return path;
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "https://muliya.ourapi.co.in/api";
  const origin = apiUrl.replace(/\/api\/?$/, "");
  return `${origin}/${path.replace(/^\/+/, "")}`;
}

export function HeroParallaxBanner() {
  const [images, setImages] = useState<string[]>(STATIC_IMAGES);

  useEffect(() => {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "https://muliya.ourapi.co.in/api";
    fetch(`${apiUrl}/header/getbannerlist`)
      .then((r) => r.json())
      .then((res) => {
        const raw = res?.data ?? res?.Data ?? res?.result ?? res?.Result ?? res;
        const list: { imageUrl?: string; banner_img?: string; isActive?: boolean }[] = Array.isArray(raw)
          ? raw
          : raw?.bannerlist ?? raw?.banners ?? [];
        const active = list.filter((b) => b.isActive !== false);
        const urls = active
          .map((b) => getBannerImageUrl(b.imageUrl ?? b.banner_img))
          .filter(Boolean);
        if (urls.length > 0) setImages(urls);
      })
      .catch(() => {
        // keep static fallback
      });
  }, []);

  return (
    <ImageBannerSwiper
      images={images}
      alt="Muliya banner"
      className="h-[calc(110vh-160px)] md:h-[calc(110vh-180px)]"
    />
  );
}
