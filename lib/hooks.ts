"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type MutableRefObject } from "react";

function subscribeMedia(query: string, onStoreChange: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener("change", onStoreChange);
  return () => media.removeEventListener("change", onStoreChange);
}

export function useMediaQuery(query: string) {
  return useSyncExternalStore(
    (onStoreChange) => subscribeMedia(query, onStoreChange),
    () => window.matchMedia(query).matches,
    () => false,
  );
}

export function useIsMobile() {
  return useMediaQuery("(max-width: 767px)");
}

export function useReducedMotion() {
  return useMediaQuery("(prefers-reduced-motion: reduce)");
}

function getWebGLSupport() {
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
    return Boolean(gl);
  } catch {
    return false;
  }
}

export function useWebGLSupport() {
  return useSyncExternalStore(
    () => () => undefined,
    getWebGLSupport,
    () => true,
  );
}

export type MouseCoords = { x: number; y: number };

/**
 * Mouse tracking via refs — does not trigger React re-renders.
 * WebGL consumers should read the ref inside useFrame.
 */
export function useMousePositionRef(
  enabled = true,
): MutableRefObject<MouseCoords> {
  const ref = useRef<MouseCoords>({ x: 0, y: 0 });

  useEffect(() => {
    if (!enabled) {
      ref.current = { x: 0, y: 0 };
      return;
    }

    const onMove = (event: MouseEvent) => {
      ref.current = {
        x: (event.clientX / window.innerWidth) * 2 - 1,
        y: -(event.clientY / window.innerHeight) * 2 + 1,
      };
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [enabled]);

  return ref;
}

/** @deprecated Prefer useMousePositionRef for animation loops */
export function useMousePosition(enabled = true) {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (!enabled) return;

    const onMove = (event: MouseEvent) => {
      const x = (event.clientX / window.innerWidth) * 2 - 1;
      const y = -(event.clientY / window.innerHeight) * 2 + 1;
      setPosition({ x, y });
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [enabled]);

  return position;
}

export function useDocumentVisible() {
  return useSyncExternalStore(
    (onStoreChange) => {
      document.addEventListener("visibilitychange", onStoreChange);
      return () => document.removeEventListener("visibilitychange", onStoreChange);
    },
    () => !document.hidden,
    () => true,
  );
}
