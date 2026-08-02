import type { Metadata } from "next";
import { metadataForPath } from "@/app/seo";
import ContactClient from "./ContactClient";

export const metadata: Metadata = metadataForPath("/contact/");

export default function ContactPage() {
  return <ContactClient />;
}
