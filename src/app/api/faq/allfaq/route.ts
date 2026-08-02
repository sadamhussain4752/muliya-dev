import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Faq } from "@/lib/models/Faq";

export async function GET() {
  await connectDB();
  const faqs = await Faq.find();
  return NextResponse.json({ success: true, faqs });
}
