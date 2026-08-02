import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Rating } from "@/lib/models/Rating";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  await connectDB();
  const { id } = await params;
  const reviews = await Rating.find({ productId: id });
  return NextResponse.json({ success: true, reviews });
}
