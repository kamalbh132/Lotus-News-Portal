// app/api/auth/logout/route.ts
import { NextResponse } from "next/server";

export async function GET() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set({ name: "lotus_token", value: "", maxAge: 0, path: "/" });
  return res;
}
