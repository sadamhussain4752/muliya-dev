import type { Metadata } from "next";
import { metadataForPath } from "@/app/seo";
import BlogPostClient from "./BlogPostClient";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  return metadataForPath(`/blog/${slug}/`);
}

export default function BlogPostPage() {
  return <BlogPostClient />;
}
