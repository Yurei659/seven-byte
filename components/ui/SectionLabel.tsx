"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type SectionLabelProps = {
  number: string;
  label: string;
  className?: string;
};

export function SectionLabel({ number, label, className }: SectionLabelProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "mb-5 flex items-center gap-3 font-display text-xs tracking-[0.28em] text-muted uppercase",
        className,
      )}
    >
      <span className="text-cyan">{number}</span>
      <span className="h-px w-8 bg-gradient-to-r from-cyan/60 to-transparent" />
      <span>{label}</span>
    </motion.div>
  );
}
