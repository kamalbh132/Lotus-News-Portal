import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    const search = searchParams.get("search");

    const whereClause: any = {};

    if (category) {
      whereClause.category = { equals: category.toLowerCase(), mode: "insensitive" };
    }

    if (search) {
      whereClause.OR = [
        { title: { contains: search, mode: "insensitive" } },
        { description: { contains: search, mode: "insensitive" } },
      ];
    }

    const news = await prisma.news.findMany({
      where: whereClause,
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(news);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to fetch news" }, { status: 500 });
  }
}

export async function POST(req: Request) {
    const body = await req.json();
    const { title, description, category, imageUrl, authorId } = body;

    if(!title || !authorId) return NextResponse.json({ error: "Missing data" }, { status: 400 });

    const news = await prisma.news.create({
        data: {
            title,
            description,
            category: category.toLowerCase(), // Force lowercase for consistency
            imageUrl,
            authorId
        }
    });

    return NextResponse.json(news, { status: 201 });
}