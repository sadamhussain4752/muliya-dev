import type { Metadata } from "next";
import { metadataForPath } from "@/app/seo";
import AboutClient from "./AboutClient";

export const metadata: Metadata = metadataForPath("/about/");

export default function AboutPage() {
  return <AboutClient />;
}
