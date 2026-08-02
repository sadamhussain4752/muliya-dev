import type { Metadata } from "next";
import { metadataForPath } from "@/app/seo";
import GoldRingsClient from "./GoldRingsClient";

export const metadata: Metadata = metadataForPath("/products/gold-rings-banglore/");

export default function GoldRingsPage() {
  return <GoldRingsClient />;
}
