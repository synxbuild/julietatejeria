import Link from "next/link";
import { event } from "@/content";

/** Renders *text between asterisks* in the italic accent typeface. */
export function Accent({ children }: { children: string }) {
  return <>{children.split("*").map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part))}</>;
}

export function Pending({ children }: { children: React.ReactNode }) {
  return <span className="pending">Falta: {children}</span>;
}

const ICONS = {
  calendar: <path d="M4 9.5h16M8 3v4M16 3v4M6 5h12a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm3 9.5 2.2 2 4-4" />,
  flame: <path d="M12 21c4 0 6.5-2.7 6.5-6.3 0-4.4-3.8-6-4.3-11.2-3 1.4-4.9 4.3-4.6 7.3-1-.5-1.6-1.4-1.8-2.5C6.3 10 5.5 12.2 5.5 14.7 5.5 18.3 8 21 12 21Z" />,
  screen: <path d="M5 5h14a1.5 1.5 0 0 1 1.5 1.500v9A1.5 1.5 0 0 1 19 17H5a1.5 1.5 0 0 1-1.5-1.500v-9A1.5 1.5 0 0 1 5 5Zm3.5 15h7M10.5 8.500v5l4-2.5-4-2.500Z" />,
  page: <path d="M7 3.5h7l4 4v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2Zm1.500 8h6m-6 4h4" />,
  audio: <path d="M4.5 14v-2a7.5 7.5 0 0 1 15 0v2m-15 0h3v6h-1a2 2 0 0 1-2-2v-4Zm15 0h-3v6h1a2 2 0 0 0 2-2v-4Z" />,
  live: <path d="M12 12h.01M8.5 8.5a5 5 0 0 0 0 7m7-7a5 5 0 0 1 0 7M5.7 5.7a9 9 0 0 0 0 12.600m12.600-12.600a9 9 0 0 1 0 12.600" />,
  cookie: <path d="M12 4a8 8 0 1 0 8 8 4 4 0 0 1-4-4 4 4 0 0 1-4-4ZM9 10h.01M9.5 15h.01m5-.5h.01" />,
  chat: <path d="M20 11.5a8 8 0 0 1-11.800 7L4 19.500l1.100-4.100A8 8 0 1 1 20 11.500Z" />,
  card: <path d="M5 6h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Zm-2 4.500h18M7 14.500h3" />,
  compass: <path d="M12 3.500a8.500 8.500 0 1 0 0 17 8.500 8.500 0 0 0 0-17Zm3.500 5-2.200 5-4.800 2 2.200-5 4.800-2Z" />,
  heart: <path d="M12 20C2.500 14 4 5.500 8.300 5.500c2 0 3.700 1.700 3.700 3.200 0-1.500 1.700-3.200 3.700-3.200C20 5.500 21.500 14 12 20Z" />,
  arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
  down: <path d="M12 5v14m-6-6 6 6 6-6" />,
};
export type IconName = keyof typeof ICONS;
export function Icon({ name }: { name: IconName }) {
  return <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">{ICONS[name]}</svg>;
}

/** Name of the challenge as a rubber stamp. */
export function Seal({ className = "" }: { className?: string }) {
  return <span className={`seal ${className}`}>{event.name}</span>;
}

const [currency, value] = event.price.split(" ");
/** Where a buy button goes: the offer block, or the payment with `checkout`. `cta` names the button in the reports. */
export function buyLink(cta: string, checkout = false) {
  const pay = checkout && event.checkoutUrl;
  return { href: pay || "#inscripcion", "data-cta-id": cta, ...(pay && { "data-track": "checkout", "data-value": value, "data-currency": currency }) };
}

/** One line and a clear next step: the arrow points down when it stays on the page and right when it goes to pay. */
export function BuyButton({ children, cta, checkout = false, price = false, light = false }: { children: React.ReactNode; cta: string; checkout?: boolean; price?: boolean; light?: boolean }) {
  return (
    <a className={`go${light ? " go-light" : ""}`} {...buyLink(cta, checkout)}>
      {children}
      <b>{price && event.price}<Icon name={checkout ? "arrow" : "down"} /></b>
    </a>
  );
}

/** Text framed like a selected layer in a design tool, with a cursor that keeps adjusting it. */
export function Selection({ children }: { children: React.ReactNode }) {
  return (
    <span className="pick">
      {children}
      <i className="pick-box" aria-hidden="true"><i /><i /><i /><i /></i>
      <i className="pick-cursor" aria-hidden="true">
        <svg viewBox="0 0 24 24"><path d="M3 2.5 21 9.500l-7.8 3L9.8 20.5 3 2.500Z" /></svg>
        <b>Juli</b>
      </i>
    </span>
  );
}

/** JUFIT wordmark without the byline, painted with currentColor. */
export function Wordmark({ className = "" }: { className?: string }) {
  return <i className={`word ${className}`} aria-hidden="true" />;
}

/** Full logo in its original colour. */
export function Logo() {
  // eslint-disable-next-line @next/next/no-img-element
  return <img className="logo" src="/jufit.svg" alt="JUFIT by Julieta" width={1800} height={792} />;
}

type FloatName = "berry-1" | "berry-2" | "petal-1" | "petal-2" | "strawberry" | "cherry" | "orange" | "blueberry";
/** Decorative cut-out that can cross section edges. Position and size come from its class; "still" keeps it fixed. */
export function Float({ name, className }: { name: FloatName; className: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img className={`float ${className}`} src={`/img/${name}.webp`} alt="" width={420} height={400} loading="lazy" />;
}

/** The previous section dips into the next one. `from` is the colour of the previous section. */
export function Notch({ from }: { from: "paper" | "blush" | "ink" | "offer" }) {
  return (
    <svg className={`notch from-${from}`} viewBox="0 0 220 44" aria-hidden="true">
      <path d="M0 0H220C176 0 160 42 110 42S44 0 0 0Z" />
      <path className="chev" d="m102 13 8 8 8-8" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap"><Logo /><Link href="/terminos">Términos y condiciones</Link><p>JuFit · {event.name} · 2027</p></div>
    </footer>
  );
}

function Tape({ words, className }: { words: React.ReactNode[]; className: string }) {
  const run = Array.from({ length: 6 }, () => words).flat();
  return (
    <div className={`tape ${className}`}>
      <div className="tape-run">{[0, 1].map((k) => <p key={k}>{run.map((w, i) => <span key={i}>{w}<Wordmark /></span>)}</p>)}</div>
    </div>
  );
}

export function Band({ words }: { words: React.ReactNode[] }) {
  return <div className="band" aria-hidden="true"><Tape words={words} className="tape-action" /></div>;
}

export function CrossedTapes({ words }: { words: string[] }) {
  return (
    <div className="crossed" aria-hidden="true">
      <Tape words={words} className="tape-rose" />
      <Tape words={words} className="tape-action" />
    </div>
  );
}
