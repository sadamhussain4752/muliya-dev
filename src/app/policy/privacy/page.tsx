import type { Metadata } from "next";
import { metadataForPath } from "@/app/seo";
import PrivacyClient from "./PrivacyClient";

export const metadata: Metadata = metadataForPath("/policy/privacy/");

export default function PrivacyPage() {
  return <PrivacyClient />;
}
