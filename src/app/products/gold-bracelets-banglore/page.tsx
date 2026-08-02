import type { Metadata } from "next";
import { metadataForPath } from "@/app/seo";
import GoldBraceletsClient from "./GoldBraceletsClient";

export const metadata: Metadata = metadataForPath("/products/gold-bracelets-banglore/");

export default function GoldBraceletsPage() {
  return <GoldBraceletsClient />;
}
