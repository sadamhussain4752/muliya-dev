import type { Metadata } from "next";
import DiamondPage from "./DiamondPage";
import { metadataForPath } from "@/app/seo";

export const metadata: Metadata = metadataForPath("/products/diamond-rings-banglore/");

export default function Page() {
  return <DiamondPage />;
}
