"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { CONTACT_LIMITS } from "@/lib/contact";
import { cn } from "@/lib/utils";

type FormState = "idle" | "loading" | "success" | "error";

type FormData = {
  name: string;
  company: string;
  email: string;
  message: string;
  website: string;
};

const initialData: FormData = {
  name: "",
  company: "",
  email: "",
  message: "",
  website: "",
};

const SUCCESS_MESSAGE =
  "お問い合わせありがとうございます。\n内容を確認のうえ、担当者よりご連絡いたします。";

const ERROR_MESSAGE =
  "送信に失敗しました。\n時間をおいて、もう一度お試しください。";

export function Contact() {
  const [data, setData] = useState<FormData>(initialData);
  const [state, setState] = useState<FormState>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const submittingRef = useRef(false);

  const onChange =
    (field: keyof FormData) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setData((prev) => ({ ...prev, [field]: event.target.value }));
      if (state === "error" || state === "success") {
        setState("idle");
        setErrorMessage("");
      }
    };

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submittingRef.current || state === "loading") return;

    if (!data.name.trim() || !data.email.trim() || !data.message.trim()) {
      setState("error");
      setErrorMessage("必須項目をご入力ください。");
      return;
    }

    if (data.message.trim().length > CONTACT_LIMITS.message.max) {
      setState("error");
      setErrorMessage(`ご相談内容は${CONTACT_LIMITS.message.max}文字以内で入力してください。`);
      return;
    }

    submittingRef.current = true;
    setState("loading");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          company: data.company,
          email: data.email,
          message: data.message,
          website: data.website,
        }),
      });

      const payload = (await response.json().catch(() => null)) as
        | { ok?: boolean; error?: string }
        | null;

      if (!response.ok || !payload?.ok) {
        setState("error");
        setErrorMessage(payload?.error || ERROR_MESSAGE);
        return;
      }

      setState("success");
      setData(initialData);
    } catch {
      setState("error");
      setErrorMessage(ERROR_MESSAGE);
    } finally {
      submittingRef.current = false;
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden py-24 sm:py-32"
      aria-labelledby="contact-title"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.1),transparent_55%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background" />
      </div>

      <Container className="relative z-10">
        <div className="mx-auto max-w-3xl text-center">
          <SectionLabel number="08" label="CONTACT" className="justify-center" />
          <SectionReveal>
            <h2
              id="contact-title"
              className="font-jp text-3xl leading-tight font-medium tracking-tight text-foreground sm:text-4xl lg:text-[2.7rem]"
            >
              未来のビジネスを、一緒につくりませんか？
            </h2>
          </SectionReveal>
          <SectionReveal delay={0.08}>
            <p className="mx-auto mt-5 max-w-xl font-jp text-sm leading-relaxed text-muted sm:text-base">
              AI・業務自動化・システム開発について、
              <br className="hidden sm:block" />
              お気軽にご相談ください。
            </p>
          </SectionReveal>
        </div>

        <SectionReveal delay={0.14} className="mx-auto mt-12 max-w-2xl">
          <form
            onSubmit={onSubmit}
            noValidate
            className="glass relative rounded-[var(--radius-panel)] p-5 transition-[border-color,box-shadow] duration-300 focus-within:border-cyan/25 focus-within:shadow-[0_0_40px_rgba(34,211,238,0.05)] sm:p-8"
            aria-describedby="contact-status"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field
                id="contact-name"
                label="お名前"
                required
                value={data.name}
                onChange={onChange("name")}
                autoComplete="name"
                maxLength={CONTACT_LIMITS.name.max}
                disabled={state === "loading"}
              />
              <Field
                id="contact-company"
                label="会社名"
                value={data.company}
                onChange={onChange("company")}
                autoComplete="organization"
                maxLength={CONTACT_LIMITS.company.max}
                disabled={state === "loading"}
              />
            </div>

            <div className="mt-5">
              <Field
                id="contact-email"
                label="メールアドレス"
                type="email"
                required
                value={data.email}
                onChange={onChange("email")}
                autoComplete="email"
                maxLength={CONTACT_LIMITS.email.max}
                disabled={state === "loading"}
              />
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="mb-2 block font-jp text-sm text-foreground"
              >
                ご相談内容 <span className="text-cyan">*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={5}
                maxLength={CONTACT_LIMITS.message.max}
                value={data.message}
                onChange={onChange("message")}
                disabled={state === "loading"}
                className="w-full resize-y rounded-[var(--radius-control)] border border-white/10 bg-white/[0.03] px-4 py-3.5 font-jp text-sm text-foreground outline-none transition-colors placeholder:text-muted/50 focus:border-cyan/40 focus:ring-1 focus:ring-cyan/30 disabled:opacity-60"
                placeholder="ご相談内容をご記入ください"
              />
              <p className="mt-2 text-right font-display text-[10px] tracking-wide text-muted/60">
                {data.message.length}/{CONTACT_LIMITS.message.max}
              </p>
            </div>

            {/* Honeypot — hidden from users, visible to bots */}
            <div className="absolute -left-[9999px] top-auto h-0 w-0 overflow-hidden" aria-hidden>
              <label htmlFor="contact-website">Website</label>
              <input
                id="contact-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={data.website}
                onChange={onChange("website")}
              />
            </div>

            <div className="mt-7 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:justify-between">
              <Button
                type="submit"
                loading={state === "loading"}
                disabled={state === "loading"}
                className="min-h-12 w-full sm:w-auto sm:min-w-[180px]"
              >
                {state === "loading" ? "送信中..." : "送信する"}
              </Button>
              <div
                id="contact-status"
                className="font-jp text-sm leading-relaxed"
                role="status"
                aria-live="polite"
                aria-atomic="true"
              >
                {state === "success" && (
                  <p className="text-cyan whitespace-pre-line">{SUCCESS_MESSAGE}</p>
                )}
                {state === "error" && (
                  <p className="text-red-300 whitespace-pre-line">{errorMessage || ERROR_MESSAGE}</p>
                )}
                {state === "idle" && (
                  <p className="text-muted/70">必須項目をご入力のうえ送信してください。</p>
                )}
                {state === "loading" && (
                  <p className="text-muted">送信処理中です…</p>
                )}
              </div>
            </div>
          </form>
        </SectionReveal>
      </Container>
    </section>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  required = false,
  type = "text",
  autoComplete,
  maxLength,
  disabled,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  type?: string;
  autoComplete?: string;
  maxLength?: number;
  disabled?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-jp text-sm text-foreground">
        {label}
        {required && <span className="text-cyan"> *</span>}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        required={required}
        value={value}
        onChange={onChange}
        autoComplete={autoComplete}
        maxLength={maxLength}
        disabled={disabled}
        className={cn(
          "min-h-12 w-full rounded-[var(--radius-control)] border border-white/10 bg-white/[0.03] px-4 py-3 font-jp text-sm text-foreground outline-none transition-colors",
          "placeholder:text-muted/50 focus:border-cyan/40 focus:ring-1 focus:ring-cyan/30 disabled:opacity-60",
        )}
      />
    </div>
  );
}
