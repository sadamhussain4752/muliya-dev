import type { Metadata } from "next";
import { Suspense } from "react";
import { metadataForPath } from "@/app/seo";
import RegisterClient from "./RegisterClient";

export const metadata: Metadata = metadataForPath("/register/");

export default function RegisterPage() {
  // RegisterClient reads ?redirect= via useSearchParams, which needs a Suspense
  // boundary for this route to prerender.
  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-50" />}>
      <RegisterClient />
    </Suspense>
  );
}
