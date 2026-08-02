import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { User } from "@/lib/models/User";

export async function GET() {
  await connectDB();
  const users = await User.find({}, "-password");
  return NextResponse.json({ success: true, users });
}
