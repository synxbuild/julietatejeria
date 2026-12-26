"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { proofOne, proofTwo } from "@/content";

type Case = (typeof proofOne.cases)[number];
type Video = (typeof proofTwo.videos)[number];

const clamp = (n: number) => Math.min(94, Math.max(6, n));

/**
 * Before/after viewer. Scrolling moves the line from "before" to "after"; the mouse, a sideways
 * drag or the arrow keys take over from there. A finger that only scrolls the page never moves the line.
 */
function Viewer({ item, index }: { item: Case; index: number }) {
  const box = useRef<HTMLDivElement>(null);
  const range = useRef<HTMLInputElement>(null);
  const pos = useRef({ now: 50, goal: 50, frame: 0, held: false, drag: false, from: 0 });

  const move = useCallback((goal: number) => {
    const p = pos.current;
    p.goal = clamp(goal);
    if (p.frame) return;
    const step = () => {
      p.now += (p.goal - p.now) * 0.2;
      const done = Math.abs(p.goal - p.now) < 0.2;
      if (done) p.now = p.goal;
      box.current?.style.setProperty("--p", String(p.now));
      if (range.current) range.current.value = String(Math.round(p.now));
      p.frame = done ? 0 : requestAnimationFrame(step);
    };
    p.frame = requestAnimationFrame(step);
  }, []);

  useEffect(() => {
    const el = box.current;
    const p = pos.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onScroll = () => {
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) { p.held = false; return; }
      if (p.held) return;
      const seen = (innerHeight - r.top) / (innerHeight + r.height);
      move(Math.min(85, Math.max(15, 85 - ((seen - 0.28 - index * 0.03) / 0.26) * 70)));
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => { removeEventListener("scroll", onScroll); cancelAnimationFrame(p.frame); p.frame = 0; };
  }, [index, move]);

  const follow = (e: React.PointerEvent) => {
    const p = pos.current;
    if (e.pointerType !== "mouse" && !p.drag && e.type === "pointermove" && Math.abs(e.clientX - p.from) < 8) return;
    p.held = p.drag = true;
    const r = e.currentTarget.getBoundingClientRect();
    move(((e.clientX - r.left) / r.width) * 100);
  };

  return (
    <div className="viewer" ref={box} onPointerMove={follow}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        Object.assign(pos.current, { from: e.clientX, drag: false });
        if (e.pointerType === "mouse") follow(e);
      }}
      onPointerUp={follow}
      onPointerLeave={(e) => { if (e.pointerType === "mouse") pos.current.held = false; }}>
      {/* eslint-disable @next/next/no-img-element */}
      <div className="side">
        <img src={`/testimonios/${item.id}-antes.webp`} alt={`${item.name}, antes`} width={640} height={800} draggable={false} loading="lazy" />
        <span className="tag">Antes</span>
      </div>
      <div className="side side-after">
        <img src={`/testimonios/${item.id}-despues.webp`} alt={`${item.name}, después`} width={640} height={800} draggable={false} loading="lazy" />
        <span className="tag tag-after">Después</span>
      </div>
      {/* eslint-enable @next/next/no-img-element */}
      <input ref={range} type="range" min={6} max={94} defaultValue={50} aria-label={`Comparar el antes y el después de ${item.name}`}
        onChange={(e) => { pos.current.held = true; move(Number(e.target.value)); }} />
      <i className="handle" aria-hidden="true"><svg viewBox="0 0 32 32"><path d="m12 10-6 6 6 6M20 10l6 6-6 6" /></svg></i>
    </div>
  );
}

export function Transformations({ cases }: { cases: readonly Case[] }) {
  return (
    <ul className="cases">
      {cases.map((c, i) => (
        <li key={c.id}>
          <Viewer item={c} index={i} />
          <h3>{c.name}</h3>
          <p>{c.text}</p>
        </li>
      ))}
    </ul>
  );
}

/** Videos load only when tapped, one at a time. */
export function VideoTestimonials({ videos }: { videos: readonly Video[] }) {
  const [playing, setPlaying] = useState<string | null>(null);
  return (
    <div className="clips">
      {videos.map((v) => (
        <figure key={v.id}>
          <div className="clip">
            {playing === v.id
              ? <video src={`/testimonios/${v.id}.mp4`} poster={`/testimonios/video-${v.id}.webp`} controls autoPlay playsInline onEnded={() => setPlaying(null)} />
              : (
                <button type="button" onClick={() => setPlaying(v.id)} aria-label={`Ver el testimonio de ${v.name}, ${v.length}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/testimonios/video-${v.id}.webp`} alt="" width={800} height={480} loading="lazy" />
                  <i className="play-big" /><small>{v.length}</small>
                </button>
              )}
          </div>
          <figcaption><b>{v.name}</b><span>{v.text}</span></figcaption>
        </figure>
      ))}
    </div>
  );
}
