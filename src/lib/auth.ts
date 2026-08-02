import type { NextRequest } from "next/server";
import jwt from "jsonwebtoken";

const SECRET = process.env.SECRET_KEY || "mn1f4mfulKNrMZ0aAqbrw";

export interface AuthTokenPayload {
  id: string;
  email: string;
  UserType?: string;
}

export function signAuthToken(payload: AuthTokenPayload): string {
  return jwt.sign(payload, SECRET, { expiresIn: "7d" });
}

/**
 * Reads the bearer token off a request and verifies it.
 * Returns null rather than throwing so routes can decide the status code.
 */
export function getAuthUser(req: NextRequest): AuthTokenPayload | null {
  const header = req.headers.get("authorization") || req.headers.get("Authorization");
  if (!header?.startsWith("Bearer ")) return null;

  const token = header.slice(7).trim();
  if (!token) return null;

  try {
    return jwt.verify(token, SECRET) as AuthTokenPayload;
  } catch {
    return null;
  }
}

/** Shape returned to the client. Never include the password hash. */
export function toPublicUser(user: {
  _id: unknown;
  email: string;
  firstname?: string;
  lastname?: string;
  mobilenumber?: string;
  UserType?: string;
  loyalty_point?: number;
}) {
  return {
    id: String(user._id),
    email: user.email,
    firstname: user.firstname ?? "",
    lastname: user.lastname ?? "",
    name: [user.firstname, user.lastname].filter(Boolean).join(" ").trim(),
    phone: user.mobilenumber ?? "",
    UserType: user.UserType ?? "3",
    loyaltyPoints: user.loyalty_point ?? 0,
  };
}

export type PublicUser = ReturnType<typeof toPublicUser>;
