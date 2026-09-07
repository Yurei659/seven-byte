"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { SceneFallback } from "@/components/3d/SceneFallback";
import { cn } from "@/lib/utils";

type FormState = "idle" | "loading" | "success" | "error";

type FormData = {
  name: string;
  company: string;
  email: string;
  message: string;
};

const initialData: FormData = {
  name: "",
  company: "",
  email: "",
  message: "",
};

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

/**
 * Client-side contact form prepared for future API integration.
 * No backend endpoint is invented — submit currently validates and
 * resolves locally so UI states (loading/success/error) can be verified.
 */
export function Contact() {
  const [data, setData] = useState<FormData>(initialData);
  const [state, setState] = useState<FormState>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const onChange =
    (field: keyof FormData) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setData((prev) => ({ ...prev, [field]: event.target.value }));
      if (state === "error") {
        setState("idle");
        setErrorMessage("");
      }
    };

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!data.name.trim() || !data.email.trim() || !data.message.trim()) {
      setState("error");
      setErrorMessage("必須項目をご入力ください。");
      return;
    }

    if (!isValidEmail(data.email.trim())) {
      setState("error");
      setErrorMessage("メールアドレスの形式をご確認ください。");
      return;
    }

    setState("loading");
    setErrorMessage("");

    try {
      // Future integration point:
      // await fetch("/api/contact", { method: "POST", body: JSON.stringify(data) })
      await new Promise((resolve) => setTimeout(resolve, 700));
      setState("success");
      setData(initialData);
    } catch {
      setState("error");
      setErrorMessage("送信に失敗しました。時間をおいて再度お試しください。");
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden py-24 sm:py-32"
      aria-labelledby="contact-title"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.12),transparent_55%)]" />
        <div className="absolute inset-0 opacity-35">
          <SceneFallback label="DIGITAL CORE" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/70 to-background" />
      </div>

      <Container className="relative z-10">
        <div className="mx-auto max-w-3xl text-center">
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
            className="glass rounded-2xl p-6 sm:p-8"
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
              />
              <Field
                id="contact-company"
                label="会社名"
                value={data.company}
                onChange={onChange("company")}
                autoComplete="organization"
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
                value={data.message}
                onChange={onChange("message")}
                className="w-full resize-y rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 font-jp text-sm text-foreground outline-none transition-colors placeholder:text-muted/50 focus:border-cyan/40 focus:ring-1 focus:ring-cyan/30"
                placeholder="ご相談内容をご記入ください"
              />
            </div>

            <div className="mt-7 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:justify-between">
              <Button type="submit" loading={state === "loading"} className="sm:min-w-[180px]">
                {state === "loading" ? "送信中..." : "送信する"}
              </Button>
              <p id="contact-status" className="font-jp text-sm" role="status" aria-live="polite">
                {state === "success" && (
                  <span className="text-cyan">お問い合わせ内容を受け付けました。</span>
                )}
                {state === "error" && (
                  <span className="text-red-300">{errorMessage}</span>
                )}
                {state === "idle" && (
                  <span className="text-muted/70">必須項目をご入力のうえ送信してください。</span>
                )}
              </p>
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
}: {
  id: string;
  label: string;
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  type?: string;
  autoComplete?: string;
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
        className={cn(
          "w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 font-jp text-sm text-foreground outline-none transition-colors",
          "placeholder:text-muted/50 focus:border-cyan/40 focus:ring-1 focus:ring-cyan/30",
        )}
      />
    </div>
  );
}
