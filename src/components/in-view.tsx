"use client";

import { useEffect } from "react";

/**
 * Marks every [data-view] element with data-in while it is on screen, so CSS can start or pause its animation.
 * data-view="once" keeps the mark after the first time.
 */
export function InView() {
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        target.toggleAttribute("data-in", isIntersecting);
        if (isIntersecting && target.getAttribute("data-view") === "once") io.unobserve(target);
      });
    }, { rootMargin: "0px 0px -18% 0px" });
    document.querySelectorAll("[data-view]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
