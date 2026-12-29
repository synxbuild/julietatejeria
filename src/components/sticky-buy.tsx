"use client";

import { useEffect, useState } from "react";
import { BuyButton } from "./ui";

/** Mobile buy bar: hidden while the hero, the offer or the closing button is on screen. */
export function StickyBuy({ label, checkout }: { label: string; checkout?: boolean }) {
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

  return <div className="sticky" data-show={show} inert={!show}><BuyButton cta="barra-fija" checkout={checkout}>{label}</BuyButton></div>;
}
