import type { Metadata } from "next";
import { metadataForPath } from "@/app/seo";
import GalleryClient from "./GalleryClient";

export const metadata: Metadata = metadataForPath("/gallery/");

export default function GalleryPage() {
  return <GalleryClient />;
}
