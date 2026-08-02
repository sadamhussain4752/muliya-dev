import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Event } from "@/lib/models/Event";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  await connectDB();
  const { id } = await params;
  const event = await Event.findById(id);
  if (!event) return NextResponse.json({ success: false, message: "Event not found" }, { status: 404 });
  return NextResponse.json({ success: true, event });
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  await connectDB();
  const { id } = await params;
  const body = await req.json();
  const event = await Event.findByIdAndUpdate(id, body, { new: true });
  if (!event) return NextResponse.json({ success: false, message: "Event not found" }, { status: 404 });
  return NextResponse.json({ success: true, event });
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  await connectDB();
  const { id } = await params;
  const event = await Event.findByIdAndDelete(id);
  if (!event) return NextResponse.json({ success: false, message: "Event not found" }, { status: 404 });
  return NextResponse.json({ success: true, message: "Event deleted successfully" });
}
