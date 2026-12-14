import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const ALLOWED_AGES = ["1.5-3", "4-6"];

const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

function getClientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded ? forwarded.split(",")[0].trim() : "unknown";
}

function pruneRateLimit(now: number) {
  if (rateLimitStore.size < 1000) return;
  for (const [key, entry] of rateLimitStore) {
    if (now > entry.resetAt) rateLimitStore.delete(key);
  }
}

function isRateLimited(ip: string) {
  const now = Date.now();
  pruneRateLimit(now);

  const entry = rateLimitStore.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  entry.count += 1;
  return entry.count > RATE_LIMIT_MAX;
}

export async function POST(request: Request) {
  try {
    if (isRateLimited(getClientIp(request))) {
      return NextResponse.json(
        { error: "Слишком много заявок. Попробуйте позже." },
        { status: 429 }
      );
    }

    const body = await request.json().catch(() => null);

    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Некорректный запрос" }, { status: 400 });
    }

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    const age =
      typeof body.age === "string" && ALLOWED_AGES.includes(body.age)
        ? body.age
        : "не указан";

    if (name.length < 2 || name.length > 80) {
      return NextResponse.json(
        { error: "Укажите корректное имя (2–80 символов)" },
        { status: 400 }
      );
    }

    const digits = phone.replace(/\D/g, "");
    if (!/^[+\d\s()\-]+$/.test(phone) || digits.length < 10 || digits.length > 15) {
      return NextResponse.json(
        { error: "Укажите корректный номер телефона" },
        { status: 400 }
      );
    }

    const application = await prisma.application.create({
      data: { name, phone, age },
    });

    return NextResponse.json({ success: true, application }, { status: 200 });
  } catch (error) {
    console.error("Ошибка при сохранении заявки:", error);
    return NextResponse.json(
      { error: "Внутренняя ошибка сервера" },
      { status: 500 }
    );
  }
}
