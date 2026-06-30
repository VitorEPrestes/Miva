import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { normalizeContactService } from "@/lib/contact";
import { checkIpRateLimit, getClientIp } from "@/lib/rate-limit";
import { prisma } from "@/lib/prisma";

const EMAIL_RATE_LIMIT = 3;
const IP_RATE_LIMIT = 8;
const RATE_WINDOW_MS = 60 * 60 * 1000;

const contactSchema = z.object({
  name: z.string().trim().min(2, "Nome é obrigatório"),
  email: z.string().trim().email("Email inválido"),
  phone: z.string().trim().optional(),
  company: z.string().trim().optional(),
  service: z.string().trim().optional(),
  message: z.string().trim().min(10, "Mensagem muito curta"),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Dados inválidos." },
        { status: 400 }
      );
    }

    const { name, email, phone, company, service, message } = parsed.data;
    const normalizedEmail = email.toLowerCase();
    const clientIp = getClientIp(
      req.headers.get("x-forwarded-for"),
      req.headers.get("x-real-ip")
    );

    const ipLimit = checkIpRateLimit(`contact:ip:${clientIp}`, IP_RATE_LIMIT, RATE_WINDOW_MS);
    if (!ipLimit.allowed) {
      return NextResponse.json(
        {
          error: "Muitas tentativas deste dispositivo. Tente novamente em alguns minutos.",
        },
        {
          status: 429,
          headers: { "Retry-After": String(ipLimit.retryAfterSeconds) },
        }
      );
    }

    const recentByEmail = await prisma.contactMessage.count({
      where: {
        email: normalizedEmail,
        createdAt: { gte: new Date(Date.now() - RATE_WINDOW_MS) },
      },
    });

    if (recentByEmail >= EMAIL_RATE_LIMIT) {
      return NextResponse.json(
        {
          error: "Limite de mensagens atingido para este email. Tente novamente mais tarde.",
        },
        { status: 429 }
      );
    }

    const normalizedService = normalizeContactService(service);

    await prisma.contactMessage.create({
      data: {
        name,
        email: normalizedEmail,
        phone: phone || null,
        company: company || null,
        service: normalizedService,
        message,
      },
    });

    return NextResponse.json({ success: true }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Erro ao enviar mensagem." }, { status: 500 });
  }
}
