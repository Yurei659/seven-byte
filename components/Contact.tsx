"use client";

import dynamic from "next/dynamic";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { SceneFallback } from "@/components/3d/SceneFallback";

const DigitalCoreCanvas = dynamic(
  () =>
    import("@/components/3d/DigitalCoreCanvas").then((mod) => mod.DigitalCoreCanvas),
  { ssr: false, loading: () => <SceneFallback /> },
);

export function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden py-28 sm:py-36"
      aria-labelledby="contact-title"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.16),transparent_55%)]" />
        <div className="absolute inset-0 opacity-50">
          <DigitalCoreCanvas intensity="compact" interactive={false} className="opacity-40" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
      </div>

      <Container className="relative z-10 text-center">
        <SectionReveal>
          <h2
            id="contact-title"
            className="mx-auto max-w-3xl font-jp text-3xl leading-tight font-medium tracking-tight text-foreground sm:text-4xl lg:text-[2.9rem]"
          >
            あなたのビジネスに、
            <br />
            次の可能性を。
          </h2>
        </SectionReveal>
        <SectionReveal delay={0.1}>
          <p className="mx-auto mt-6 max-w-xl font-jp text-sm leading-relaxed text-muted sm:text-base">
            AI、業務自動化、システム開発について、お気軽にご相談ください。
          </p>
        </SectionReveal>
        <SectionReveal delay={0.18} className="mt-10">
          <Button className="px-10 py-4 text-base" ariaLabel="お問い合わせ">
            お問い合わせ
          </Button>
        </SectionReveal>
      </Container>
    </section>
  );
}
