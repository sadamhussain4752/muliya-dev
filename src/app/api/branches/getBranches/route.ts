import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Branch } from "@/lib/models/Branch";

export async function GET() {
  await connectDB();
  const branches = await Branch.find();
  return NextResponse.json({ success: true, branches });
}
