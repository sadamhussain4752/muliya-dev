import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { GoldRate } from "@/lib/models/GoldRate";

export async function POST(req: NextRequest) {
  await connectDB();
  const body = await req.json();
  const { title, gold22KT, gold24KT, gold18KT, silverRate, date, status, createdBy } = body;
  if (!title || gold22KT == null || gold24KT == null || !date) {
    return NextResponse.json({ success: false, error: "Missing required fields" }, { status: 400 });
  }
  const rate = await GoldRate.create({ title, gold22KT, gold24KT, gold18KT, silverRate, date, status, createdBy });
  return NextResponse.json({ success: true, rate }, { status: 201 });
}
