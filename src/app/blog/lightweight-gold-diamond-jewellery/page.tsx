import type { Metadata } from "next";
import Lightweigth from "./Lightweigth";
import { metadataForPath } from "@/app/seo";

export const metadata: Metadata = metadataForPath("/blog/lightweight-gold-diamond-jewellery/");

export default function Page() {
  return <Lightweigth />;
}
