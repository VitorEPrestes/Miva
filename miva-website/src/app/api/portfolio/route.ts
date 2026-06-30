import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");
  const featured = searchParams.get("featured");

  const where = {
    published: true,
    ...(category ? { category } : {}),
    ...(featured === "true" ? { featured: true } : {}),
  };

  const projects = await prisma.portfolioProject.findMany({
    where,
    orderBy: { completedAt: "desc" },
  });

  return NextResponse.json({ projects });
}

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const {
      title,
      slug,
      description,
      content,
      category,
      technologies,
      imageUrl,
      images,
      clientName,
      clientUrl,
      featured,
      published,
      completedAt,
    } = body;

    if (!title || !slug || !description || !category) {
      return NextResponse.json(
        { error: "Título, slug, descrição e categoria são obrigatórios." },
        { status: 400 }
      );
    }

    const project = await prisma.portfolioProject.create({
      data: {
        title,
        slug,
        description,
        content,
        category,
        technologies,
        imageUrl,
        images,
        clientName,
        clientUrl,
        featured: featured || false,
        published: published || false,
        completedAt: completedAt ? new Date(completedAt) : null,
      },
    });

    return NextResponse.json({ project }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Erro ao criar projeto." },
      { status: 500 }
    );
  }
}