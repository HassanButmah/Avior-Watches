import { secret, key, sign, failure } from "@/lib/admin";
import { NextRequest, NextResponse } from "next/server";

const attempts = new Map<string, { count: number; until: number }>();

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  const record = attempts.get(ip);

  if (record && record.until > now && record.count >= 5) {
    return NextResponse.json(
      { ok: false, message: "Too many attempts. Try again later." },
      { status: 429 },
    );
  }
  if (!secret) return failure("Admin sign-in is not configured.");
  const body = await request.json().catch(() => null);
  if (
    body?.username !== (process.env.ADMIN_USERNAME || "admin") ||
    body?.password !== secret
  ) {
    const next =
      record && record.until > now
        ? { count: record.count + 1, until: record.until }
        : { count: 1, until: now + 10 * 60 * 1000 };
    attempts.set(ip, next);
    return NextResponse.json(
      { ok: false, message: "Invalid credentials" },
      { status: 401 },
    );
  }

  attempts.delete(ip);
  const result = NextResponse.json({ ok: true });
  const expiry = String(Date.now() + 3600000);
  result.cookies.set(key, expiry + "." + sign(expiry), {
    httpOnly: true,
    path: "/",
    secure: request.nextUrl.protocol === "https:",
    sameSite: "strict",
    maxAge: 3600,
  });
  return result;
}
export function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(key);
  return res;
}
