import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest, props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const news = await prisma.news.findUnique({ where: { id: params.id } });
  if (!news) return NextResponse.json({ error: "News not found" }, { status: 404 });
  return NextResponse.json(news);
}

export async function PUT(req: NextRequest, props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const body = await req.json();
  const { title, description, category, imageUrl } = body;

  try {
    const updated = await prisma.news.update({
      where: { id: params.id },
      data: { title, description, category: category.toLowerCase(), imageUrl },
    });
    return NextResponse.json(updated);
  } catch (e) {
    return NextResponse.json({ error: "Update failed" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  try {
    await prisma.news.delete({ where: { id: params.id } });
    return NextResponse.json({ message: "Deleted successfully" });
  } catch (e) {
    return NextResponse.json({ error: "News not found" }, { status: 404 });
  }
}