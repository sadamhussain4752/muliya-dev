import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { SubBrand } from "@/lib/models/SubBrand";

export async function GET() {
  await connectDB();
  const subbrands = await SubBrand.find();
  return NextResponse.json({ success: true, subbrands });
}
