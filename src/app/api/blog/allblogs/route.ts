import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Blog } from "@/lib/models/Blog";

export async function GET() {
  await connectDB();
  const blogs = await Blog.find();
  return NextResponse.json({ success: true, blogs });
}
