import type { Metadata } from "next";
import Offerpage from "./Offerpage";
import { metadataForPath } from "@/app/seo";

export const metadata: Metadata = metadataForPath("/blog/jewellery-offers-bangalore/");

export default function Page() {
  return <Offerpage />;
}
