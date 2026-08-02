import type { Metadata } from "next";
import { metadataForPath } from "@/app/seo";
import GoldSchemeClient from "./GoldSchemeClient";

export const metadata: Metadata = metadataForPath("/policy/gold-scheme/");

export default function GoldSchemePage() {
  return <GoldSchemeClient />;
}
