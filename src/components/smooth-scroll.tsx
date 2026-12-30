"use client";

import { useEffect } from "react";

/**
 * Glide for the mouse wheel, on every page. Touch screens keep their own scroll, which is already smooth, and do not
 * download the library; neither do people who asked for less motion.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    let stop = () => {}, gone = false;
    import("lenis").then(({ default: Lenis }) => {
      if (gone) return;
      const lenis = new Lenis({ autoRaf: true, anchors: true, stopInertiaOnNavigate: true });
      stop = () => lenis.destroy();
    });
    return () => { gone = true; stop(); };
  }, []);
  return null;
}
