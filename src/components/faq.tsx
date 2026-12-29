"use client";

import { useState } from "react";
import type { Faq as Item } from "@/content";
import { Pending } from "./ui";

/** Questions that open and close by easing their height. */
export function Faq({ items }: { items: Item[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div>
      {items.map((f, i) => (
        <div key={f.q} className="faq-item">
          <h3><button type="button" aria-expanded={open === i} aria-controls={`faq-${i}`} onClick={() => setOpen(open === i ? null : i)}>{f.q}</button></h3>
          <div id={`faq-${i}`} className={`faq-body${open === i ? " open" : ""}`} inert={open !== i}>
            <div><p>{f.a} {f.pending && <Pending>{f.pending}</Pending>}</p></div>
          </div>
        </div>
      ))}
    </div>
  );
}
