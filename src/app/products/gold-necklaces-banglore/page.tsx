import type { Metadata } from "next";
import NecklacesPage from "./Necklaces";
import { metadataForPath } from "@/app/seo";

export const metadata: Metadata = metadataForPath("/products/gold-necklaces-banglore/");

export default function Page() {
  return <NecklacesPage />;
}
