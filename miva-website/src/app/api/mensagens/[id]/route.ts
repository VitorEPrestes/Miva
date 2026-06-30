import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

async function requireSession() {
  const session = await auth();
  if (!session?.user) {
    return null;
  }
  return session;
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await requireSession();
  if (!session) {
    return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
  }

  const { id } = await params;

  try {
    const body = await req.json();

    if (typeof body.read !== "boolean") {
      return NextResponse.json({ error: "Campo read inválido." }, { status: 400 });
    }

    const message = await prisma.contactMessage.update({
      where: { id },
      data: { read: body.read },
    });

    revalidatePath("/admin/mensagens");
    revalidatePath("/admin");

    return NextResponse.json({ message });
  } catch {
    return NextResponse.json({ error: "Mensagem não encontrada." }, { status: 404 });
  }
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await requireSession();
  if (!session) {
    return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
  }

  const { id } = await params;

  try {
    await prisma.contactMessage.delete({ where: { id } });

    revalidatePath("/admin/mensagens");
    revalidatePath("/admin");

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Mensagem não encontrada." }, { status: 404 });
  }
}
