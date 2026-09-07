"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type ButtonProps = {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  onClick?: (event: React.MouseEvent<HTMLElement>) => void;
  type?: "button" | "submit";
  ariaLabel?: string;
};

const variants = {
  primary:
    "bg-primary text-white shadow-[0_0_0_1px_rgba(59,130,246,0.35),0_12px_40px_rgba(59,130,246,0.22)] hover:bg-[#4b8ff7]",
  secondary:
    "bg-transparent text-foreground shadow-[inset_0_0_0_1px_rgba(148,163,184,0.28)] hover:shadow-[inset_0_0_0_1px_rgba(34,211,238,0.45)] hover:text-cyan",
  ghost: "bg-transparent text-muted hover:text-foreground",
};

function handleHashNavigation(
  href: string | undefined,
  event: React.MouseEvent<HTMLElement>,
  onClick?: (event: React.MouseEvent<HTMLElement>) => void,
) {
  onClick?.(event);
  if (!href?.startsWith("#")) return;
  event.preventDefault();
  const target = document.getElementById(href.slice(1));
  target?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function Button({
  children,
  href,
  variant = "primary",
  className,
  onClick,
  type = "button",
  ariaLabel,
}: ButtonProps) {
  const classes = cn(
    "group relative inline-flex items-center justify-center overflow-hidden rounded-full px-7 py-3 text-sm font-medium tracking-[0.08em] transition-all duration-300",
    variants[variant],
    className,
  );

  const content = (
    <>
      <span className="relative z-10">{children}</span>
      {variant === "primary" && (
        <span className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      )}
    </>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        className={classes}
        aria-label={ariaLabel}
        onClick={(event) => handleHashNavigation(href, event, onClick)}
        whileHover={{ y: -1 }}
        whileTap={{ scale: 0.985 }}
        transition={{ duration: 0.2 }}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      className={classes}
      aria-label={ariaLabel}
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.985 }}
      transition={{ duration: 0.2 }}
    >
      {content}
    </motion.button>
  );
}
