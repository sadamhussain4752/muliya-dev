import { productStaticParamsForRoute } from "@/app/products/static-product-params";

export function generateStaticParams() {
  return productStaticParamsForRoute("diamond-bracelets-banglore");
}

export default function ProductIdLayout({ children }: { children: React.ReactNode }) {
  return children;
}
