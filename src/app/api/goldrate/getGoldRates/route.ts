import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { GoldRate } from "@/lib/models/GoldRate";

export async function GET() {
  await connectDB();
  const rates = await GoldRate.find().sort({ createdAt: -1 });
  return NextResponse.json({ success: true, rates });
}
