import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Faq } from "@/lib/models/Faq";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  await connectDB();
  const { id } = await params;
  const faq = await Faq.findById(id);
  if (!faq) return NextResponse.json({ success: false, message: "FAQ not found" }, { status: 404 });
  return NextResponse.json({ success: true, faq });
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  await connectDB();
  const { id } = await params;
  const body = await req.json();
  const faq = await Faq.findByIdAndUpdate(id, body, { new: true });
  if (!faq) return NextResponse.json({ success: false, message: "FAQ not found" }, { status: 404 });
  return NextResponse.json({ success: true, faq });
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  await connectDB();
  const { id } = await params;
  const faq = await Faq.findByIdAndDelete(id);
  if (!faq) return NextResponse.json({ success: false, message: "FAQ not found" }, { status: 404 });
  return NextResponse.json({ success: true, message: "FAQ deleted successfully" });
}
