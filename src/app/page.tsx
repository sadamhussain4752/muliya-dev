import { Home } from "@/app/pages/Home";
import type { Metadata } from "next";
import { metadataForPath } from "@/app/seo";

export const metadata: Metadata = metadataForPath("/");

export default function Page() {
  return <Home />;
}
