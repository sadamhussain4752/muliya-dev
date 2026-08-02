import type { Metadata } from "next";
import { metadataForPath } from "@/app/seo";
import CollectionProductClient from "./CollectionProductClient";

interface CollectionProductPageProps {
  params: Promise<{
    slug: string;
    productId: string;
  }>;
}

export async function generateMetadata({
  params,
}: CollectionProductPageProps): Promise<Metadata> {
  const { slug, productId } = await params;

  return metadataForPath(`/collections/${slug}/products/${productId}/`);
}

export default function CollectionProductPage({
  params,
}: CollectionProductPageProps) {
  return <CollectionProductClient params={params} />;
}
