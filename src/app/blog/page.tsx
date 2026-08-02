import type { Metadata } from "next";
import { metadataForPath } from "@/app/seo";
import BlogClient from "./BlogClient";

export const metadata: Metadata = metadataForPath("/blog/");

export default function BlogPage() {
  return <BlogClient />;
}
