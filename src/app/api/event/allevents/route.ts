import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Event } from "@/lib/models/Event";

export async function GET() {
  await connectDB();
  const events = await Event.find();
  return NextResponse.json({ success: true, events });
}
