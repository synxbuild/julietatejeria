"use client";

import { useEffect, useRef, useState } from "react";

const PLATES = ["plate-1", "plate-2", "plate-3", "bowl"];
// Quarter arcs between the four steps, clockwise from the upper right.
const ARCS = ["M318.8 81.200A168 168 0 0 1 318.8 318.8", "M318.8 318.800A168 168 0 0 1 81.2 318.8", "M81.2 318.800A168 168 0 0 1 81.2 81.2", "M81.2 81.200A168 168 0 0 1 318.8 81.2"];

/** The four steps of the cycle around a plate. It plays while on screen; choosing a step stops it there. */
export function CyclePlate({ steps }: { steps: readonly string[] }) {
  const box = useRef<HTMLDivElement>(null);
  // `turn` only grows, so the dot always travels forward; the step is turn % 4.
  const [turn, setTurn] = useState(0);
  const [onScreen, setOnScreen] = useState(false);
  const [held, setHeld] = useState(false);
  const step = turn % steps.length;

  useEffect(() => {
    if (!box.current) return;
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0.45 });
    io.observe(box.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!onScreen || held || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setTurn((t) => t + 1), 2300);
    return () => clearInterval(id);
  }, [onScreen, held]);

  const choose = (i: number) => {
    setHeld(true);
    setTurn((t) => t + ((i - (t % steps.length) + steps.length) % steps.length));
  };

  return (
    <div className="cycle" ref={box}>
      <svg viewBox="0 0 400 400" aria-hidden="true">
        {ARCS.map((d) => <path key={d} className="arc" d={d} />)}
        {ARCS.map((d, i) => <path key={d} className="arc arc-on" d={d} pathLength={1} data-on={i < step} />)}
        <g className="runner" style={{ transform: `rotate(${turn * 90}deg)` }}><circle cx="318.8" cy="81.2" r="34" /></g>
      </svg>
      <div className="plates">
        {PLATES.map((name, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={name} src={`/img/${name}.webp`} alt="" width={560} height={560} data-state={i === step ? "on" : i === (step + 3) % 4 ? "gone" : "next"} />
        ))}
      </div>
      <ol>
        {steps.map((name, i) => (
          <li key={name}>
            <button type="button" aria-pressed={i === step} onClick={() => choose(i)}><b>{i + 1}</b><span>{name}</span></button>
          </li>
        ))}
      </ol>
    </div>
  );
}
