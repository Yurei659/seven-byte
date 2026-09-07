"use client";

import { Button } from "@/components/ui/Button";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { cn } from "@/lib/utils";

type SectionCTAProps = {
  title: string;
  description?: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  className?: string;
};

export function SectionCTA({
  title,
  description,
  primaryHref = "#contact",
  primaryLabel = "お問い合わせ",
  secondaryHref = "#services",
  secondaryLabel = "サービスを見る",
  className,
}: SectionCTAProps) {
  return (
    <SectionReveal className={cn("mt-12", className)}>
      <div className="flex flex-col items-start justify-between gap-5 rounded-2xl border border-white/10 bg-surface/40 px-5 py-6 sm:flex-row sm:items-center sm:px-7">
        <div className="max-w-xl">
          <p className="font-jp text-base font-medium text-foreground sm:text-lg">{title}</p>
          {description && (
            <p className="mt-2 font-jp text-sm leading-relaxed text-muted">{description}</p>
          )}
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Button href={primaryHref} className="min-h-11 w-full sm:w-auto">
            {primaryLabel}
          </Button>
          <Button href={secondaryHref} variant="secondary" className="min-h-11 w-full sm:w-auto">
            {secondaryLabel}
          </Button>
        </div>
      </div>
    </SectionReveal>
  );
}
