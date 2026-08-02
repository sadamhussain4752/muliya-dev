import type { Metadata } from "next";
import GoldcoinsPage from "./Goldcoins";
import { metadataForPath } from "@/app/seo";

export const metadata: Metadata = metadataForPath("/products/gold-coins-banglore/");

export default function Page() {
  return <GoldcoinsPage />;
}
