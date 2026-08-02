import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Product } from "@/lib/models/Product";

export async function GET(req: NextRequest) {
  await connectDB();
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");
  const brand_id = searchParams.get("brand_id");
  const sub_brand_id = searchParams.get("sub_brand_id");
  const lang = searchParams.get("lang");

  const filter: Record<string, unknown> = {};
  if (category) filter.category = category;
  if (brand_id) filter.brand_id = brand_id;
  if (sub_brand_id) filter.sub_brand_id = sub_brand_id;
  if (lang) filter.lang = lang;

  const products = await Product.find(filter);
  return NextResponse.json({ success: true, products });
}
