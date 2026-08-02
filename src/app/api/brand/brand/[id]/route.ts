import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Brand } from "@/lib/models/Brand";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  await connectDB();
  const { id } = await params;
  const brand = await Brand.findById(id);
  if (!brand) return NextResponse.json({ success: false, message: "Brand not found" }, { status: 404 });
  return NextResponse.json({ success: true, brand });
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  await connectDB();
  const { id } = await params;
  const body = await req.json();
  const brand = await Brand.findByIdAndUpdate(id, body, { new: true });
  if (!brand) return NextResponse.json({ success: false, message: "Brand not found" }, { status: 404 });
  return NextResponse.json({ success: true, brand });
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  await connectDB();
  const { id } = await params;
  const brand = await Brand.findByIdAndDelete(id);
  if (!brand) return NextResponse.json({ success: false, message: "Brand not found" }, { status: 404 });
  return NextResponse.json({ success: true, message: "Brand deleted successfully" });
}
