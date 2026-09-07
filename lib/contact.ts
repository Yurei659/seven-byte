export const CONTACT_LIMITS = {
  name: { min: 1, max: 80 },
  company: { min: 0, max: 120 },
  email: { min: 3, max: 254 },
  message: { min: 1, max: 2000 },
  honeypot: { max: 0 },
} as const;

export type ContactPayload = {
  name: string;
  company: string;
  email: string;
  message: string;
  /** Honeypot — must remain empty for humans */
  website?: string;
};

export type ContactValidationResult =
  | { ok: true; data: Required<Omit<ContactPayload, "website">> & { website: string } }
  | { ok: false; error: string; code: "VALIDATION_ERROR" | "SPAM" };

function sanitizeText(value: unknown, max: number) {
  if (typeof value !== "string") return "";
  return value.replace(/\0/g, "").trim().slice(0, max);
}

function isValidEmail(value: string) {
  if (value.length > CONTACT_LIMITS.email.max) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function validateContactPayload(input: unknown): ContactValidationResult {
  if (!input || typeof input !== "object") {
    return { ok: false, code: "VALIDATION_ERROR", error: "リクエストが不正です。" };
  }

  const body = input as Record<string, unknown>;
  const name = sanitizeText(body.name, CONTACT_LIMITS.name.max);
  const company = sanitizeText(body.company, CONTACT_LIMITS.company.max);
  const email = sanitizeText(body.email, CONTACT_LIMITS.email.max).toLowerCase();
  const message = sanitizeText(body.message, CONTACT_LIMITS.message.max);
  const website = sanitizeText(body.website, 200);

  // Honeypot filled → treat as spam (silent success at API layer).
  if (website.length > 0) {
    return { ok: false, code: "SPAM", error: "Rejected." };
  }

  if (!name || !email || !message) {
    return {
      ok: false,
      code: "VALIDATION_ERROR",
      error: "必須項目をご入力ください。",
    };
  }

  if (name.length > CONTACT_LIMITS.name.max) {
    return {
      ok: false,
      code: "VALIDATION_ERROR",
      error: "お名前が長すぎます。",
    };
  }

  if (!isValidEmail(email)) {
    return {
      ok: false,
      code: "VALIDATION_ERROR",
      error: "メールアドレスの形式をご確認ください。",
    };
  }

  if (message.length > CONTACT_LIMITS.message.max) {
    return {
      ok: false,
      code: "VALIDATION_ERROR",
      error: "ご相談内容が長すぎます。",
    };
  }

  return {
    ok: true,
    data: { name, company, email, message, website: "" },
  };
}
