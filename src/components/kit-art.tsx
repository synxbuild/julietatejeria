import { Wordmark } from "./ui";

const BARS = [34, 58, 82, 46, 96, 62, 38, 74, 100, 54, 70, 42, 88, 56, 32, 66, 92, 48, 60, 36, 78, 50];

function Guide() {
  return (
    <div className="k-guide">
      <i /><i />
      <div className="k-page">
        <Wordmark />
        <b>Guía práctica</b>
        <ul><li /><li /><li className="k-found" /><li /></ul>
      </div>
    </div>
  );
}

function Routine() {
  return <div className="k-video"><i className="play-big" /><b>10:00</b><span><i /></span></div>;
}

function Audio() {
  const bars = BARS.map((h, i) => <i key={i} style={{ height: `${h}%` }} />);
  return (
    <div className="k-audio">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/juli/avatar.webp" alt="" width={160} height={160} loading="lazy" />
      <div><span>{bars}</span><span className="k-played">{bars}</span></div>
    </div>
  );
}

/** The usual way gets blocked; the marker takes the other one and still arrives. */
function Roadmap() {
  const detour = "M28 130H92C126 130 118 66 152 66H214C248 66 240 130 274 130H300";
  return (
    <svg className="k-road" viewBox="0 0 330 190">
      <path className="k-plain" d="M28 130H300" />
      <path className="k-detour" d={detour} />
      <g className="k-block"><circle cx="183" cy="130" r="17" /><path d="m176 123 14 14m0-14-14 14" /></g>
      <circle className="k-stop" cx="28" cy="130" r="9" /><circle className="k-stop k-end" cx="300" cy="130" r="9" />
      <text x="20" y="164">Lunes</text><text x="183" y="172" textAnchor="middle">Se complicó</text><text x="183" y="46" textAnchor="middle">Otra manera</text><text x="310" y="164" textAnchor="end">Sigues</text>
      <circle className="k-walker" r="11" style={{ offsetPath: `path("${detour}")` }} />
    </svg>
  );
}

const ART = { guide: Guide, routine: Routine, audio: Audio, roadmap: Roadmap };

export function KitArt({ id }: { id: keyof typeof ART }) {
  const Art = ART[id];
  return <div className="k-art" data-view aria-hidden="true"><Art /></div>;
}
