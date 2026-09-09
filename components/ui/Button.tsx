"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

type ButtonProps = {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "ghost" | "strong";
  className?: string;
  onClick?: (event: React.MouseEvent<HTMLElement>) => void;
  type?: "button" | "submit";
  ariaLabel?: string;
  disabled?: boolean;
  loading?: boolean;
  arrow?: boolean;
};

const variants = {
  primary:
    "bg-primary text-white shadow-[0_0_0_1px_rgba(59,130,246,0.35),0_10px_32px_rgba(59,130,246,0.16)] hover:bg-[#4b8ff7] hover:shadow-[0_0_0_1px_rgba(59,130,246,0.5),0_14px_40px_rgba(59,130,246,0.22)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan",
  secondary:
    "bg-transparent text-foreground shadow-[inset_0_0_0_1px_rgba(148,163,184,0.28)] hover:shadow-[inset_0_0_0_1px_rgba(34,211,238,0.4)] hover:text-cyan focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan",
  ghost:
    "bg-transparent text-muted hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan",
  strong:
    "min-h-12 bg-primary px-8 text-white shadow-[0_0_0_1px_rgba(59,130,246,0.45),0_16px_48px_rgba(59,130,246,0.28)] hover:bg-[#4b8ff7] hover:shadow-[0_0_0_1px_rgba(34,211,238,0.35),0_20px_56px_rgba(59,130,246,0.32)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan",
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
  arrow = false,
}: ButtonProps) {
  const reducedMotion = useReducedMotion();
  const isDisabled = disabled || loading;

  const classes = cn(
    "group relative inline-flex min-h-11 items-center justify-center overflow-hidden rounded-[var(--radius-control)] px-7 py-3 text-sm font-medium tracking-[0.06em] transition-all duration-200 disabled:pointer-events-none disabled:opacity-55",
    variants[variant],
    className,
  );

  const content = (
    <>
      <span className="relative z-10 inline-flex items-center gap-2">
        {loading && (
          <span
            className="h-3.5 w-3.5 animate-spin rounded-full border border-white/30 border-t-white"
            aria-hidden
          />
        )}
        <span>{children}</span>
        {arrow && (
          <span
            aria-hidden
            className="inline-block transition-transform duration-200 ease-out group-hover:translate-x-1"
          >
            →
          </span>
        )}
      </span>
      {(variant === "primary" || variant === "strong") && !isDisabled && (
        <span className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/12 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
      )}
    </>
  );

  const motionProps = reducedMotion
    ? {}
    : {
        whileHover: isDisabled ? undefined : { y: -1 },
        whileTap: isDisabled ? undefined : { scale: 0.985 },
        transition: { duration: 0.18 },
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
