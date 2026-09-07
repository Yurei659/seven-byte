"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState, useSyncExternalStore } from "react";

function useCanUseCustomCursor() {
  return useSyncExternalStore(
    (onStoreChange) => {
      const media = window.matchMedia("(pointer: coarse)");
      const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
      const update = () => onStoreChange();
      media.addEventListener("change", update);
      motion.addEventListener("change", update);
      return () => {
        media.removeEventListener("change", update);
        motion.removeEventListener("change", update);
      };
    },
    () =>
      !window.matchMedia("(pointer: coarse)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}

export function CustomCursor() {
  const enabled = useCanUseCustomCursor();
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 320, damping: 28, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 320, damping: 28, mass: 0.4 });
  const [hovering, setHovering] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    document.body.classList.add("tech-cursor");

    const move = (event: MouseEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
    };

    const onOver = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const interactive = target?.closest(
        "a, button, [data-cursor='interactive'], input, textarea, select, label",
      );
      const editable = target?.closest("input, textarea, select, [contenteditable='true']");
      setHovering(Boolean(interactive) && !editable);
      setHidden(Boolean(editable));
    };

    window.addEventListener("mousemove", move, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });

    return () => {
      document.body.classList.remove("tech-cursor");
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", onOver);
    };
  }, [enabled, x, y]);

  if (!enabled || hidden) return null;

  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[90] mix-blend-difference"
        style={{
          x: springX,
          y: springY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      >
        <div
          className={`rounded-full border transition-all duration-300 ${
            hovering
              ? "h-10 w-10 border-cyan/80 bg-cyan/10"
              : "h-5 w-5 border-white/50 bg-transparent"
          }`}
        />
      </motion.div>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[90] h-1.5 w-1.5 rounded-full bg-cyan"
        style={{
          x,
          y,
          translateX: "-50%",
          translateY: "-50%",
        }}
      />
    </>
  );
}
