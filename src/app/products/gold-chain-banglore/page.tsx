import type { Metadata } from "next";
import ChainPage from "./ChainPage";
import { metadataForPath } from "@/app/seo";

export const metadata: Metadata = metadataForPath("/products/gold-chain-banglore/");

export default function Page() {
  return <ChainPage />;
}
