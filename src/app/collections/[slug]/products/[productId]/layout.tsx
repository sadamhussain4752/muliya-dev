import { collections } from "@/app/data/collections";

export function generateStaticParams({ params }: { params: { slug: string } }) {
  const collection = collections.find((item) => item.slug === params.slug);

  return (
    collection?.products.map((product) => ({
      productId: product.id.replace(":", "-"),
    })) ?? []
  );
}

export default function CollectionProductLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
