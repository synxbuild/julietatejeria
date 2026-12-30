/* eslint-disable @next/next/no-img-element */
import { Wordmark } from "./ui";
import "./kit.css";

function Guide() {
  return (
    <div className="kit kit-guide">
      <ol>{[13, 14, 15, 16, 17].map((d) => <li key={d}>{d}</li>)}</ol>
      <div><Wordmark /><b>Guía de 5 días</b><small>Ejercicios prácticos</small></div>
    </div>
  );
}

function PersonalMap() {
  return (
    <div className="kit kit-map">
      <svg viewBox="0 0 272 192">
        <path className="land" d="M0 120c40-26 70 4 108-10s46-52 92-50 54 24 72 14v118H0Z" />
        <path className="land land-2" d="M0 160c52-22 84 8 128-6s70-34 144-18v56H0Z" />
        <path className="route" d="M26 164c34-6 30-40 62-42s34 30 66 22 26-46 52-58" />
        {[[26, 164], [88, 122], [154, 144]].map(([x, y]) => <circle key={x} className="stop" cx={x} cy={y} r="6" />)}
        <g className="compass" transform="translate(214 74)"><circle r="40" /><path className="ticks" d="M0-32v7M0 25v7M-32 0h7M25 0h7" /><g className="needle"><path d="M0-25 8 0h-16Z" /><path d="M0 25-8 0H8Z" /></g><circle className="pin" r="4" /></g>
      </svg>
      <b>Tu mapa<br />personal</b>
    </div>
  );
}

function Meditation() {
  return (
    <div className="kit kit-phone">
      <span className="breathing"><img src="/juli/avatar-2.webp" alt="" width={160} height={160} loading="lazy" /></span>
      <b>Suelta la culpa</b>
      <small>Meditación guiada</small>
      <span className="track"><i /></span>
      <i className="play-big" />
    </div>
  );
}

function Letters() {
  return (
    <div className="kit kit-letters">
      <div><em>A la mujer que voy a ser</em></div>
      <div>
        <small>Carta de renuncia</small>
        <em>Renuncio a volver a empezar</em>
        <svg viewBox="0 0 110 40"><path d="M6 27C16 2 26 4 22 20S8 38 18 30s18-20 22-10-4 14 4 8 8-12 12-6 0 10 8 4 10-10 14-4 6 6 26-6" /></svg>
      </div>
    </div>
  );
}

function Routine() {
  return (
    <div className="kit kit-tablet">
      <img src="/juli/routine.webp" alt="" width={600} height={456} loading="lazy" />
      <i className="play-big" /><b>10:00</b><span className="track"><i /></span>
    </div>
  );
}

function Live() {
  return (
    <div className="kit kit-laptop">
      <div>
        <ul>{[0, 1, 2].map((i) => <li key={i} />)}</ul>
        <p><img src="/juli/webinar.webp" alt="" width={960} height={600} loading="lazy" /><small>En vivo</small></p>
        <b>Encuentro en directo <em>con Juli</em></b>
      </div>
    </div>
  );
}

function Workbook() {
  return <div className="kit kit-book"><div><Wordmark /><b>2027</b><span>Tu game plan</span><small>Workbook</small></div></div>;
}

const ART = { guide: Guide, map: PersonalMap, meditation: Meditation, letters: Letters, routine: Routine, live: Live, workbook: Workbook };
export type KitId = keyof typeof ART;

/** One piece, cropped in a tile. */
export function KitArt({ id }: { id: KitId }) {
  const Art = ART[id];
  return <div className="k-art" data-view aria-hidden="true"><Art /></div>;
}

/** Everything she receives in one picture. */
export function KitStack({ label, bonus }: { label: string; bonus: string }) {
  return (
    <div className="stack" data-view role="img" aria-label={label}>
      {Object.entries(ART).map(([id, Art]) => <Art key={id} />)}
      <strong aria-hidden="true">{bonus}</strong>
    </div>
  );
}
