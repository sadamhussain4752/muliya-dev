import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { GoldRate } from "@/lib/models/GoldRate";

export async function GET() {
  await connectDB();
  const rate = await GoldRate.findOne({ status: true }).sort({ createdAt: -1 });
  if (!rate) return NextResponse.json({ success: false, message: "No gold rate found" }, { status: 404 });
  return NextResponse.json({ success: true, rate });
}
