/* eslint-disable @next/next/no-img-element */
import { event } from "@/content";
import { Float, Wordmark } from "./ui";

const WEEK = [["Lun", 11], ["Mar", 12], ["Mié", 13], ["Jue", 14], ["Vie", 15], ["Sáb", 16], ["Dom", 17]] as const;

export function WeekCard() {
  return (
    <div className="week">
      <ol>
        {WEEK.map(([name, n]) => (
          <li key={n} className={n < 13 ? "" : n === 13 ? "in start" : n === 17 ? "in live" : "in"}>
            <span>{name}</span><b>{n}</b>
            {n === 13 && <small>Inicio</small>}
            {n === 17 && <small>En vivo</small>}
          </li>
        ))}
      </ol>
    </div>
  );
}

const WAVE = [30, 55, 80, 45, 95, 60, 35, 75, 100, 50, 70, 40, 85, 55, 30, 65, 90, 45, 60, 35];
/** Voice note: the second row of bars is the played part and gets uncovered as it plays. */
function Voice({ className }: { className: string }) {
  const bars = WAVE.map((h, i) => <i key={i} style={{ height: `${h}%` }} />);
  return (
    <div className={`bubble ${className}`}>
      <i className="play" />
      <span className="wave"><span>{bars}</span><span className="played">{bars}</span></span>
    </div>
  );
}

/** Offer composition: webinar on the laptop, group on the phone, audio and meditation cards. */
export function OfferMockup() {
  return (
    <div className="mock" data-view role="img" aria-label="El reto en pantalla: webinar en vivo, grupo, audios de Juli y meditación con la coach">
      <div className="iso" aria-hidden="true">
        {[13, 14, 15, 16].map((n) => <div key={n} className={`cover cover-${n}`}><span>Audio de Juli</span><b>{n}</b><Wordmark /></div>)}
      </div>
      <div className="laptop" aria-hidden="true">
        <div className="screen">
          <ul className="guests">{[0, 1, 2].map((i) => <li key={i} />)}</ul>
          <div className="host"><img src="/juli/webinar.webp" alt="" width={960} height={600} loading="lazy" /><p className="live-pill">En vivo</p></div>
          <p className="screen-title"><b>Webinar <em>con Juli</em></b>Domingo 17 de enero</p>
        </div>
        <div className="base" />
      </div>
      <div className="phone" aria-hidden="true">
        <p className="phone-top"><img src="/juli/avatar.webp" alt="" width={160} height={160} loading="lazy" /><span>{event.name}<small>Grupo del reto</small></span></p>
        <Voice className="voice-1" />
        <div className="bubble mine"><i className="line" /><i className="line short" /><svg className="like" viewBox="0 0 24 24"><path d="M12 21C1 14 2 4 8 4c2.5 0 4 2 4 3.5C12 6 13.5 4 16 4c6 0 7 10-4 17Z" /></svg></div>
        <Voice className="voice-2" />
        <div className="meditation"><i /><span>Meditación con la coach</span></div>
      </div>
      <Float name="petal-1" className="f-mock-3" />
    </div>
  );
}
