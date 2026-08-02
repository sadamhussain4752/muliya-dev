import { productStaticParamsForRoute } from "@/app/products/static-product-params";

export function generateStaticParams() {
  return productStaticParamsForRoute("diamond-bangles-banglore");
}

export default function ProductIdLayout({ children }: { children: React.ReactNode }) {
  return children;
}
