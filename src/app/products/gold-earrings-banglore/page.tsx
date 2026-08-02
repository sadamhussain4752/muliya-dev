import type { Metadata } from "next";
import EarringPage from "./EarringPage";
import { metadataForPath } from "@/app/seo";

export const metadata: Metadata = metadataForPath("/products/gold-earrings-banglore/");

export default function Page() {
  return <EarringPage />;
}
