import type { Metadata } from "next";
import { Suspense } from "react";
import { metadataForPath } from "@/app/seo";
import LoginClient from "./LoginClient";

export const metadata: Metadata = metadataForPath("/login/");

export default function LoginPage() {
  // LoginClient reads ?redirect= via useSearchParams, which needs a Suspense
  // boundary for this route to prerender.
  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-50" />}>
      <LoginClient />
    </Suspense>
  );
}
