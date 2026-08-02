import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { User } from "@/lib/models/User";
import { getAuthUser, toPublicUser } from "@/lib/auth";

/**
 * Restores a session from a stored token. The client trusts this rather than
 * the cached user object, so a deleted or changed account can't keep a stale
 * session alive.
 */
export async function GET(req: NextRequest) {
  const auth = getAuthUser(req);
  if (!auth) {
    return NextResponse.json({ success: false, error: "Not authenticated" }, { status: 401 });
  }

  await connectDB();

  const user = await User.findById(auth.id).select("-password");
  if (!user) {
    return NextResponse.json({ success: false, error: "Account no longer exists" }, { status: 401 });
  }

  return NextResponse.json({ success: true, user: toPublicUser(user) });
}
