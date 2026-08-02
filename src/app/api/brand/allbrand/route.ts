import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Brand } from "@/lib/models/Brand";

export async function GET() {
  await connectDB();
  const brands = await Brand.find();
  return NextResponse.json({ success: true, brands });
}
