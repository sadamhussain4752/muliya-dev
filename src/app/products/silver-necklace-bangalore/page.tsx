import type { Metadata } from "next";
import { CategoryProductsPage } from "@/app/components/CategoryProductsPage";
import { SILVER_SUBNAV, SILVER_DETAIL_BASE, SILVER_COLLECTION_SLUG, SILVER_BANNER } from "../silver-jewellery-banglore/silverNav";

export const metadata: Metadata = {
  title: "Silver Necklaces in Bangalore | Muliya Jewellers",
  description: "Discover handcrafted sterling silver necklaces at Muliya Jewellers, Bangalore.",
};

export default function Page() {
  return (
    <CategoryProductsPage
      brand="silver"
      category="Necklace"
      title="Silver Necklaces"
      description="Discover handcrafted sterling silver necklaces at Muliya Jewellers, Bangalore."
      breadcrumbLabel="Silver Necklaces"
      bannerSrc={SILVER_BANNER}
      detailBasePath={SILVER_DETAIL_BASE}
      collectionSlug={SILVER_COLLECTION_SLUG}
      subNav={SILVER_SUBNAV}
    />
  );
}
