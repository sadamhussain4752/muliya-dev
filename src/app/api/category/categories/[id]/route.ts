import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Category } from "@/lib/models/Category";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  await connectDB();
  const { id } = await params;
  const category = await Category.findById(id);
  if (!category) return NextResponse.json({ success: false, message: "Category not found" }, { status: 404 });
  return NextResponse.json({ success: true, category });
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  await connectDB();
  const { id } = await params;
  const body = await req.json();
  const category = await Category.findByIdAndUpdate(id, body, { new: true });
  if (!category) return NextResponse.json({ success: false, message: "Category not found" }, { status: 404 });
  return NextResponse.json({ success: true, category });
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  await connectDB();
  const { id } = await params;
  const category = await Category.findByIdAndDelete(id);
  if (!category) return NextResponse.json({ success: false, message: "Category not found" }, { status: 404 });
  return NextResponse.json({ success: true, message: "Category deleted successfully" });
}
