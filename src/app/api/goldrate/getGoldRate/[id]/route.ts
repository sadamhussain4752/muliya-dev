import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { GoldRate } from "@/lib/models/GoldRate";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  await connectDB();
  const { id } = await params;
  const rate = await GoldRate.findById(id);
  if (!rate) return NextResponse.json({ success: false, message: "Gold rate not found" }, { status: 404 });
  return NextResponse.json({ success: true, rate });
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  await connectDB();
  const { id } = await params;
  const body = await req.json();
  const rate = await GoldRate.findByIdAndUpdate(id, body, { new: true });
  if (!rate) return NextResponse.json({ success: false, message: "Gold rate not found" }, { status: 404 });
  return NextResponse.json({ success: true, rate });
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  await connectDB();
  const { id } = await params;
  const rate = await GoldRate.findByIdAndDelete(id);
  if (!rate) return NextResponse.json({ success: false, message: "Gold rate not found" }, { status: 404 });
  return NextResponse.json({ success: true, message: "Gold rate deleted successfully" });
}
