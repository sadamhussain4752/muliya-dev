import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Banner } from "@/lib/models/Banner";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  await connectDB();
  const { id } = await params;
  const banner = await Banner.findById(id);
  if (!banner) return NextResponse.json({ success: false, message: "Banner not found" }, { status: 404 });
  return NextResponse.json({ success: true, banner });
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  await connectDB();
  const { id } = await params;
  const body = await req.json();
  const banner = await Banner.findByIdAndUpdate(id, body, { new: true });
  if (!banner) return NextResponse.json({ success: false, message: "Banner not found" }, { status: 404 });
  return NextResponse.json({ success: true, banner });
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  await connectDB();
  const { id } = await params;
  const banner = await Banner.findByIdAndDelete(id);
  if (!banner) return NextResponse.json({ success: false, message: "Banner not found" }, { status: 404 });
  return NextResponse.json({ success: true, message: "Banner deleted successfully" });
}
