import type { Metadata } from "next";
import { metadataForPath } from "@/app/seo";
import ReturnClient from "./ReturnClient";

export const metadata: Metadata = metadataForPath("/policy/return/");

export default function ReturnPage() {
  return <ReturnClient />;
}
