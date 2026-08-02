import type { Metadata } from "next";
import AshayaPage from "./AshayaPage";
import { metadataForPath } from "@/app/seo";

export const metadata: Metadata = metadataForPath("/blog/akshaya-tritiya-gold-offers-bangalore/");

export default function Page() {
  return <AshayaPage />;
}
