import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Rating } from "@/lib/models/Rating";

export async function GET() {
  await connectDB();
  const reviews = await Rating.find();
  return NextResponse.json({ success: true, reviews });
}

export async function POST(req: Request) {
  await connectDB();
  const body = await req.json();
  const { productId, userId, rating, comment } = body;
  if (!rating) return NextResponse.json({ success: false, error: "Rating is required" }, { status: 400 });
  const review = await Rating.create({ productId, userId, rating, comment });
  return NextResponse.json({ success: true, review }, { status: 201 });
}
