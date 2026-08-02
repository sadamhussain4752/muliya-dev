import type { Metadata } from "next";
import { metadataForPath } from "@/app/seo";
import TermsClient from "./TermsClient";

export const metadata: Metadata = metadataForPath("/policy/terms/");

export default function TermsPage() {
  return <TermsClient />;
}
