import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { SubBrand } from "@/lib/models/SubBrand";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  await connectDB();
  const { id } = await params;
  const subbrand = await SubBrand.findById(id);
  if (!subbrand) return NextResponse.json({ success: false, message: "Sub-brand not found" }, { status: 404 });
  return NextResponse.json({ success: true, subbrand });
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  await connectDB();
  const { id } = await params;
  const body = await req.json();
  const subbrand = await SubBrand.findByIdAndUpdate(id, body, { new: true });
  if (!subbrand) return NextResponse.json({ success: false, message: "Sub-brand not found" }, { status: 404 });
  return NextResponse.json({ success: true, subbrand });
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  await connectDB();
  const { id } = await params;
  const subbrand = await SubBrand.findByIdAndDelete(id);
  if (!subbrand) return NextResponse.json({ success: false, message: "Sub-brand not found" }, { status: 404 });
  return NextResponse.json({ success: true, message: "Sub-brand deleted successfully" });
}
