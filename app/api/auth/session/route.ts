// app/api/auth/session/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "change_me";

export async function GET(req: Request) {
  try {
    const token = (req as any).cookies?.lotus_token || req.headers.get("cookie")?.split("lotus_token=")?.[1]?.split(";")?.[0];
    if (!token) return NextResponse.json({ user: null });

    const decoded: any = jwt.verify(token, JWT_SECRET);
    const user = await prisma.user.findUnique({ where: { id: decoded.id }, select: { id: true, name: true, email: true, role: true } });
    return NextResponse.json({ user });
  } catch (err) {
    return NextResponse.json({ user: null });
  }
}
