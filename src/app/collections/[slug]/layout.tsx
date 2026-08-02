import { collections } from "@/app/data/collections";

export function generateStaticParams() {
  return collections.map((collection) => ({
    slug: collection.slug,
  }));
}

export default function CollectionSlugLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
