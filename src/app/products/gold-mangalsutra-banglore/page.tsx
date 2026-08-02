import type { Metadata } from "next";
import { metadataForPath } from "@/app/seo";
import GoldMangalsutraClient from "./GoldMangalsutraClient";

export const metadata: Metadata = metadataForPath("/products/gold-mangalsutra-banglore/");

export default function GoldMangalsutraPage() {
  return <GoldMangalsutraClient />;
}
