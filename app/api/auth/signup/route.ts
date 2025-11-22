import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
  try {
    const { name, email, password } = await req.json();
    if (!email || !password) return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    
    const exists = await prisma.user.findUnique({ where: { email } });
    if (exists) return NextResponse.json({ error: "User exists" }, { status: 400 });
    
    const hashed = await bcrypt.hash(password, 10);
    
    // First user becomes ADMIN, others USER
    const userCount = await prisma.user.count();
    const role = userCount === 0 ? "ADMIN" : "USER";
    
    const user = await prisma.user.create({ 
        data: { name, email, password: hashed, role } 
    });
    
    return NextResponse.json({ id: user.id, email: user.email, role: user.role }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: "Failed to create user" }, { status: 500 });
  }
}