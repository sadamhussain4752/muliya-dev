import { Suspense } from "react";
import { CategoryProductsPage, type SubNavItem } from "@/app/components/CategoryProductsPage";

const ALL_SUBNAV: SubNavItem[] = [
  { label: "All", href: "/products" },
  { label: "Rings", href: "/products?category=Rings", category: "Rings" },
  { label: "Earrings", href: "/products?category=Earrings", category: "Earrings" },
  { label: "Necklaces", href: "/products?category=Necklace", category: "Necklace" },
  { label: "Pendants", href: "/products?category=Pendants", category: "Pendants" },
  { label: "Bangles", href: "/products?category=Bangles", category: "Bangles" },
  { label: "Bracelets", href: "/products?category=Bracelet", category: "Bracelet" },
  { label: "Chains", href: "/products?category=Chain", category: "Chain" },
  { label: "Mangalsutra", href: "/products?category=Mangalsutra", category: "Mangalsutra" },
];

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string; category?: string }>;
}) {
  const sp = await searchParams;
  const category = sp.category;
  const search = sp.search;
  const title = search ? `Search results for “${search}”` : category ? `${category} Jewellery` : "All Jewellery";

  return (
    <Suspense fallback={null}>
      <CategoryProductsPage
        category={category}
        title={title}
        description="Browse our full range of gold, diamond and silver jewellery."
        breadcrumbLabel="All Products"
        detailBasePath="/products"
        collectionSlug="products"
        subNav={ALL_SUBNAV}
        searchQuery={search}
      />
    </Suspense>
  );
}
