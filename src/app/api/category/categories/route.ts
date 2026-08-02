import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Category } from "@/lib/models/Category";

export async function GET() {
  await connectDB();
  const categories = await Category.find();
  return NextResponse.json({ success: true, categories });
}

export async function POST(req: NextRequest) {
  await connectDB();
  const body = await req.json();
  const { name, description, isActive, createdBy, lang, imageUrl, category_img_desktop, category_img_mobile } = body;
  const category = await Category.create({ name, description, isActive, createdBy, lang, imageUrl, category_img_desktop, category_img_mobile });
  return NextResponse.json({ success: true, category }, { status: 201 });
}
