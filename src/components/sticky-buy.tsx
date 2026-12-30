"use client";

import { useEffect, useState } from "react";

/** Mobile buy bar: hidden while another buy button, marked with data-has-buy, is on screen. */
export function StickyBuy({ children }: { children: React.ReactNode }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const visible = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
      setShow(visible.size === 0);
    });
    document.querySelectorAll("[data-has-buy]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return <div className="sticky" data-show={show} inert={!show}>{children}</div>;
}
