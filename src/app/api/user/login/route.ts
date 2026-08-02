import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db";
import { User } from "@/lib/models/User";
import { signAuthToken, toPublicUser } from "@/lib/auth";

export async function POST(req: NextRequest) {
  await connectDB();

  const body = await req.json();
  // The sign-in form lets customers use either their email or their phone.
  const identifier: string = (body.email ?? body.emailOrPhone ?? body.mobilenumber ?? "").trim();
  const password: string = body.password ?? "";

  if (!identifier || !password) {
    return NextResponse.json(
      { success: false, error: "Email or phone and password are required" },
      { status: 400 }
    );
  }

  const user = await User.findOne(
    identifier.includes("@")
      ? { email: identifier.toLowerCase() }
      : { mobilenumber: identifier }
  );

  // Same message for "no such user" and "wrong password" so the endpoint
  // can't be used to discover which accounts exist.
  if (!user) {
    return NextResponse.json({ success: false, error: "Invalid credentials" }, { status: 401 });
  }

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) {
    return NextResponse.json({ success: false, error: "Invalid credentials" }, { status: 401 });
  }

  const token = signAuthToken({ id: String(user._id), email: user.email, UserType: user.UserType });

  return NextResponse.json({ success: true, token, user: toPublicUser(user) });
}
