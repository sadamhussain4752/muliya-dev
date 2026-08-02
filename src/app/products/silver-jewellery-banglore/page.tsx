import type { Metadata } from "next";
import { metadataForPath } from "@/app/seo";
import { CategoryProductsPage } from "@/app/components/CategoryProductsPage";
import {
  SILVER_SUBNAV,
  SILVER_DETAIL_BASE,
  SILVER_COLLECTION_SLUG,
  SILVER_BANNER,
} from "./silverNav";

export const metadata: Metadata = metadataForPath("/products/silver-jewellery-bangalore/");

export default function Page() {
  return (
    <CategoryProductsPage
      brand="silver"
      title="Silver Jewellery"
      description="Discover our exquisite range of sterling silver jewellery — necklaces, earrings, bracelets, pendants and bangles. Use the tabs above to browse a specific category."
      breadcrumbLabel="Silver Collection"
      bannerSrc={SILVER_BANNER}
      detailBasePath={SILVER_DETAIL_BASE}
      collectionSlug={SILVER_COLLECTION_SLUG}
      subNav={SILVER_SUBNAV}
    />
  );
}
