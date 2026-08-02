import type { Metadata } from "next";
import { CategoryProductsPage } from "@/app/components/CategoryProductsPage";
import { SILVER_SUBNAV, SILVER_DETAIL_BASE, SILVER_COLLECTION_SLUG, SILVER_BANNER } from "../silver-jewellery-banglore/silverNav";

export const metadata: Metadata = {
  title: "Silver Pendants in Bangalore | Muliya Jewellers",
  description: "Beautiful sterling silver pendants and brooches at Muliya Jewellers, Bangalore.",
};

export default function Page() {
  return (
    <CategoryProductsPage
      brand="silver"
      category="Pendants"
      title="Silver Pendants"
      description="Beautiful sterling silver pendants and brooches at Muliya Jewellers, Bangalore."
      breadcrumbLabel="Silver Pendants"
      bannerSrc={SILVER_BANNER}
      detailBasePath={SILVER_DETAIL_BASE}
      collectionSlug={SILVER_COLLECTION_SLUG}
      subNav={SILVER_SUBNAV}
    />
  );
}
