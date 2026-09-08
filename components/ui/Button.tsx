"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

type ButtonProps = {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  onClick?: (event: React.MouseEvent<HTMLElement>) => void;
  type?: "button" | "submit";
  ariaLabel?: string;
  disabled?: boolean;
  loading?: boolean;
};

const variants = {
  primary:
    "bg-primary text-white shadow-[0_0_0_1px_rgba(59,130,246,0.35),0_12px_40px_rgba(59,130,246,0.18)] hover:bg-[#4b8ff7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan",
  secondary:
    "bg-transparent text-foreground shadow-[inset_0_0_0_1px_rgba(148,163,184,0.28)] hover:shadow-[inset_0_0_0_1px_rgba(34,211,238,0.45)] hover:text-cyan focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan",
  ghost:
    "bg-transparent text-muted hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan",
};

function handleHashNavigation(
  href: string | undefined,
  event: React.MouseEvent<HTMLElement>,
  onClick?: (event: React.MouseEvent<HTMLElement>) => void,
) {
  onClick?.(event);
  if (!href?.startsWith("#") || event.defaultPrevented) return;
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
  disabled = false,
  loading = false,
}: ButtonProps) {
  const reducedMotion = useReducedMotion();
  const isDisabled = disabled || loading;

  const classes = cn(
    "group relative inline-flex items-center justify-center overflow-hidden rounded-full px-7 py-3 text-sm font-medium tracking-[0.06em] transition-all duration-300 disabled:pointer-events-none disabled:opacity-55",
    variants[variant],
    className,
  );

  const content = (
    <>
      <span className="relative z-10 inline-flex items-center gap-2 transition-transform duration-300 group-hover:translate-x-0.5">
        {loading && (
          <span
            className="h-3.5 w-3.5 animate-spin rounded-full border border-white/30 border-t-white"
            aria-hidden
          />
        )}
        {children}
      </span>
      {variant === "primary" && !isDisabled && (
        <span className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      )}
    </>
  );

  const motionProps = reducedMotion
    ? {}
    : {
        whileHover: isDisabled ? undefined : { y: -1 },
        whileTap: isDisabled ? undefined : { scale: 0.985 },
        transition: { duration: 0.2 },
      };

  if (href) {
    return (
      <motion.a
        href={href}
        className={classes}
        aria-label={ariaLabel}
        aria-disabled={isDisabled || undefined}
        onClick={(event) => {
          if (isDisabled) {
            event.preventDefault();
            return;
          }
          handleHashNavigation(href, event, onClick);
        }}
        {...motionProps}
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
      disabled={isDisabled}
      aria-busy={loading || undefined}
      {...motionProps}
    >
      {content}
    </motion.button>
  );
}
