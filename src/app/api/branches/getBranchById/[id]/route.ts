import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Branch } from "@/lib/models/Branch";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  await connectDB();
  const { id } = await params;
  const branch = await Branch.findById(id);
  if (!branch) return NextResponse.json({ success: false, message: "Branch not found" }, { status: 404 });
  return NextResponse.json({ success: true, branch });
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  await connectDB();
  const { id } = await params;
  const body = await req.json();
  const branch = await Branch.findByIdAndUpdate(id, body, { new: true });
  if (!branch) return NextResponse.json({ success: false, message: "Branch not found" }, { status: 404 });
  return NextResponse.json({ success: true, branch });
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  await connectDB();
  const { id } = await params;
  const branch = await Branch.findByIdAndDelete(id);
  if (!branch) return NextResponse.json({ success: false, message: "Branch not found" }, { status: 404 });
  return NextResponse.json({ success: true, message: "Branch deleted successfully" });
}
