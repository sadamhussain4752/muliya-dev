import type { Metadata } from "next";
import { metadataForPath } from "@/app/seo";
import CollectionClient from "./CollectionClient";

interface CollectionPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({
  params,
}: CollectionPageProps): Promise<Metadata> {
  const { slug } = await params;

  return metadataForPath(`/collections/${slug}/`);
}

export default function CollectionPage({ params }: CollectionPageProps) {
  return <CollectionClient params={params} />;
}
