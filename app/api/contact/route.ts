import { NextResponse } from "next/server";
import { validateContactPayload } from "@/lib/contact";
import { deliverContactMessage } from "@/lib/mail";
import { checkRateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";

function clientKey(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  const realIp = request.headers.get("x-real-ip");
  const ip = forwarded?.split(",")[0]?.trim() || realIp || "unknown";
  return `contact:${ip}`;
}

function json(
  body: Record<string, unknown>,
  status: number,
  headers?: Record<string, string>,
) {
  return NextResponse.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      ...headers,
    },
  });
}

export async function POST(request: Request) {
  const limit = checkRateLimit(clientKey(request));
  if (!limit.allowed) {
    return json(
      {
        ok: false,
        error: "送信回数の上限に達しました。しばらくしてから再度お試しください。",
      },
      429,
      { "Retry-After": String(limit.retryAfterSec) },
    );
  }

  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return json({ ok: false, error: "リクエストが不正です。" }, 400);
  }

  const validated = validateContactPayload(raw);

  // Honeypot: pretend success so bots don't adapt.
  if (!validated.ok && validated.code === "SPAM") {
    console.info("[contact] rejected spam submission");
    return json({ ok: true }, 200);
  }

  if (!validated.ok) {
    return json({ ok: false, error: validated.error }, 400);
  }

  try {
    const result = await deliverContactMessage({
      name: validated.data.name,
      company: validated.data.company,
      email: validated.data.email,
      message: validated.data.message,
    });

    console.info("[contact] accepted", {
      provider: result.provider,
      delivered: result.delivered,
      messageLength: validated.data.message.length,
      hasCompany: Boolean(validated.data.company),
    });

    return json({ ok: true }, 200);
  } catch (error) {
    console.error("[contact] delivery failed", {
      reason: error instanceof Error ? error.name : "unknown",
    });
    return json(
      {
        ok: false,
        error: "送信に失敗しました。時間をおいて、もう一度お試しください。",
      },
      500,
    );
  }
}

export function GET() {
  return json({ ok: false, error: "Method Not Allowed" }, 405, {
    Allow: "POST",
  });
}

export function PUT() {
  return json({ ok: false, error: "Method Not Allowed" }, 405, {
    Allow: "POST",
  });
}

export function DELETE() {
  return json({ ok: false, error: "Method Not Allowed" }, 405, {
    Allow: "POST",
  });
}
