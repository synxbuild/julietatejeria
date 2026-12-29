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
/** Ticket with a tear-off stub. Sends to the offer block, or to the payment with `checkout`. `cta` names the button in the reports; `stub` replaces the price. */
export function BuyButton({ children, cta, stub = event.price, checkout = false, light = false }: { children: React.ReactNode; cta: string; stub?: string; checkout?: boolean; light?: boolean }) {
  const pay = checkout && event.checkoutUrl;
  return (
    <a className={`btn${light ? " btn-light" : ""}`} href={pay || "#inscripcion"} data-cta-id={cta} {...(pay && { "data-track": "checkout", "data-value": value, "data-currency": currency })}>
      <span className="btn-main"><small aria-hidden="true">Entrada · {event.name}</small>{children}</span>
      <b className="btn-stub">{stub}</b>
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
