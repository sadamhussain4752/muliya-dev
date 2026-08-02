import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db";
import { User } from "@/lib/models/User";
import { signAuthToken, toPublicUser } from "@/lib/auth";

export async function POST(req: NextRequest) {
  await connectDB();

  const body = await req.json();

  // The storefront form collects a single "name" field; the model wants both parts.
  const rawName: string = (body.name ?? "").trim();
  const [derivedFirst, ...derivedRest] = rawName.split(/\s+/).filter(Boolean);

  const firstname: string = (body.firstname ?? derivedFirst ?? "").trim();
  const lastname: string = (body.lastname ?? derivedRest.join(" ") ?? "").trim();
  const email: string = (body.email ?? "").trim().toLowerCase();
  const mobilenumber: string = (body.mobilenumber ?? body.phone ?? "").trim();
  const password: string = body.password ?? "";

  if (!firstname || !email || !mobilenumber || !password) {
    return NextResponse.json(
      { success: false, error: "Name, email, phone and password are all required" },
      { status: 400 }
    );
  }

  if (password.length < 6) {
    return NextResponse.json(
      { success: false, error: "Password must be at least 6 characters" },
      { status: 400 }
    );
  }

  const existing = await User.findOne({ $or: [{ email }, { mobilenumber }] });
  if (existing) {
    return NextResponse.json(
      {
        success: false,
        error:
          existing.email === email
            ? "That email is already registered"
            : "That phone number is already registered",
      },
      { status: 409 }
    );
  }

  const hashed = await bcrypt.hash(password, 10);

  const user = await User.create({
    firstname,
    // The schema requires lastname; fall back to the first name for single-word names.
    lastname: lastname || firstname,
    email,
    password: hashed,
    mobilenumber,
    username: body.username ?? email,
    lang: body.lang ?? "1",
    UserType: "3", // storefront customer
  });

  // Sign the customer in straight away so they can carry on to checkout.
  const token = signAuthToken({ id: String(user._id), email: user.email, UserType: user.UserType });

  return NextResponse.json(
    { success: true, token, user: toPublicUser(user) },
    { status: 201 }
  );
}
