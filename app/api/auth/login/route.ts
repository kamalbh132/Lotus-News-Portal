// app/api/auth/login/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "change_me";

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return NextResponse.json({ error: "Invalid" }, { status: 401 });
    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return NextResponse.json({ error: "Invalid" }, { status: 401 });

    const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: "7d" });
    const res = NextResponse.json({ message: "ok", user: { id: user.id, name: user.name, email: user.email, role: user.role } });
    res.cookies.set({ name: "lotus_token", value: token, httpOnly: true, path: "/", maxAge: 60*60*24*7 });
    return res;
  } catch (err) {
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}
