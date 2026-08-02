import type { Metadata } from "next";
import { metadataForPath } from "@/app/seo";
import PipClient from "./PipClient";

export const metadata: Metadata = metadataForPath("/policy/pip/");

export default function PipPage() {
  return <PipClient />;
}
