import type { Metadata } from "next";
import { CategoryProductsPage } from "@/app/components/CategoryProductsPage";
import { SILVER_SUBNAV, SILVER_DETAIL_BASE, SILVER_COLLECTION_SLUG, SILVER_BANNER } from "../silver-jewellery-banglore/silverNav";

export const metadata: Metadata = {
  title: "Silver Earrings in Bangalore | Muliya Jewellers",
  description: "Explore our range of sterling silver earrings and studs at Muliya Jewellers, Bangalore.",
};

export default function Page() {
  return (
    <CategoryProductsPage
      brand="silver"
      category="Earrings"
      title="Silver Earrings"
      description="Explore our range of sterling silver earrings and studs at Muliya Jewellers, Bangalore."
      breadcrumbLabel="Silver Earrings"
      bannerSrc={SILVER_BANNER}
      detailBasePath={SILVER_DETAIL_BASE}
      collectionSlug={SILVER_COLLECTION_SLUG}
      subNav={SILVER_SUBNAV}
    />
  );
}
