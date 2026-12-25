"use client";
import { useEffect } from "react";

// Lets the characters inside `ref` look at the pointer. The direction is
// written to CSS variables, so React does not render on every move.
export function useLook(ref) {
  useEffect(() => {
    const node = ref.current;
    if (!node || !window.matchMedia?.("(hover: hover)").matches) return undefined;
    let frame = 0;
    const onMove = (event) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const box = node.getBoundingClientRect();
        const clamp = (value) => Math.max(-1, Math.min(1, value)).toFixed(2);
        const x = (event.clientX - (box.left + box.width / 2)) / (window.innerWidth / 2.5);
        const y = (event.clientY - (box.top + box.height * 0.65)) / (window.innerHeight / 2);
        node.style.setProperty("--look-x", clamp(x));
        node.style.setProperty("--look-y", clamp(y));
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, [ref]);
}
