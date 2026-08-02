import type { Metadata } from "next";
import { metadataForPath } from "@/app/seo";
import ShowroomClient from "./ShowroomClient";

export const metadata: Metadata = metadataForPath("/jewellery-showroom-bangalore/");

export default function ShowroomPage() {
  return <ShowroomClient />;
}
