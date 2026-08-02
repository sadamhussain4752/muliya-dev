import type { Metadata } from "next";
import GoldSaving from "./GoldSaving";
import { metadataForPath } from "@/app/seo";

export const metadata: Metadata = metadataForPath("/blog/gold-savings-scheme-bangalore/");

export default function Page() {
  return <GoldSaving />;
}
