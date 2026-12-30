"use client";

import { useEffect, useRef } from "react";

/** Goes through the radios of its parent by itself while they are on screen. It stops for good as soon as she picks one. */
export function AutoPick({ every = 3600 }: { every?: number }) {
  const mark = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const box = mark.current?.parentElement;
    if (!box || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const radios = [...box.querySelectorAll<HTMLInputElement>('input[type="radio"]')];
    if (radios.some((r) => r.checked)) return; // she picked one before the script arrived
    const live = box.querySelector("[aria-live]");
    let timer = 0;

    const next = () => { radios[(radios.findIndex((r) => r.checked) + 1) % radios.length].checked = true; };
    const pause = () => { clearInterval(timer); box.removeAttribute("data-auto"); };
    const io = new IntersectionObserver(([entry]) => {
      pause();
      if (entry.intersectionRatio < 0.5) return; // isIntersecting is also true for a sliver in some browsers
      box.setAttribute("data-auto", "");
      next();
      timer = window.setInterval(next, every);
    }, { threshold: 0.5 });
    const stop = () => { io.disconnect(); pause(); live?.setAttribute("aria-live", "polite"); };

    // Screen readers only hear the answers she asks for.
    live?.setAttribute("aria-live", "off");
    box.style.setProperty("--every", `${every}ms`);
    box.addEventListener("click", stop);
    box.addEventListener("focusin", stop);
    io.observe(box);
    return () => { stop(); box.removeEventListener("click", stop); box.removeEventListener("focusin", stop); };
  }, [every]);

  return <span ref={mark} hidden />;
}
