import type { Metadata } from "next";
import { metadataForPath } from "@/app/seo";
import GoldPendantsClient from "./GoldPendantsClient";

export const metadata: Metadata = metadataForPath("/products/gold-pendants-banglore/");

export default function GoldPendantsPage() {
  return <GoldPendantsClient />;
}
