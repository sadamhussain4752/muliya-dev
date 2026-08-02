import type { Metadata } from "next";
import { metadataForPath } from "@/app/seo";
import ReturnRefundClient from "./ReturnRefundClient";

export const metadata: Metadata = metadataForPath("/policy/return-refund/");

export default function ReturnRefundPage() {
  return <ReturnRefundClient />;
}
