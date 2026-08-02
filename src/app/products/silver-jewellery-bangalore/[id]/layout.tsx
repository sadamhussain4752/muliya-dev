import { productStaticParamsForRoute } from "@/app/products/static-product-params";

export function generateStaticParams() {
  return productStaticParamsForRoute("silver-jewellery-bangalore");
}

export default function ProductIdLayout({ children }: { children: React.ReactNode }) {
  return children;
}
