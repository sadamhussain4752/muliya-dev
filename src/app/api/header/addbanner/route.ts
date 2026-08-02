import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Banner } from "@/lib/models/Banner";

export async function POST(req: NextRequest) {
  await connectDB();
  const body = await req.json();
  const { name, description, createdBy, lang, link_brand, imageUrl, banner_img_mob } = body;
  if (!name || !description || !createdBy || !lang || !link_brand) {
    return NextResponse.json({ success: false, error: "Missing required fields" }, { status: 400 });
  }
  const banner = await Banner.create({ name, description, createdBy, lang, link_brand, imageUrl, banner_img_mob });
  return NextResponse.json({ success: true, banner }, { status: 201 });
}
