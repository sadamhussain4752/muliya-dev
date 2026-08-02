import type { Metadata } from "next";
import BanglesPage from "./BanglesPage";
import { metadataForPath } from "@/app/seo";

export const metadata: Metadata = metadataForPath("/products/gold-bangles-banglore/");

export default function Page() {
  return <BanglesPage />;
}
