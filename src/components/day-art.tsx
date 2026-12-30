/** Day 13: she signs her resignation from starting over. */
const SIGNATURE = "M52 176C64 142 78 146 72 166S52 192 66 180s22-26 28-12-6 18 6 10 10-16 16-8 0 14 10 6 12-14 18-6 8 8 14 4";
function Resign() {
  return (
    <svg viewBox="0 0 200 220">
      <rect className="sheet sheet-2" x="38" y="14" width="136" height="190" rx="7" />
      <rect className="sheet" x="28" y="10" width="144" height="198" rx="7" />
      <text x="43" y="38" className="start heading">Carta de renuncia</text>
      <text x="44" y="78" className="start hand">Renuncio</text><text x="44" y="102" className="start hand">a volver</text><text x="44" y="126" className="start hand">a empezar</text>
      <path className="signature" d={SIGNATURE} pathLength="1" />
      <g className="pen" style={{ offsetPath: `path("${SIGNATURE}")` }}><path d="m0 0 4-12 24-24 8 8-24 24Z" /><path d="m0 0 4-12 8 8Z" /></g>
    </svg>
  );
}

/** Day 14: the usual phrase gets crossed out and answered in another way. */
function Talk() {
  return (
    <svg viewBox="0 0 200 220">
      <g className="said">
        <path d="M24 32h122a16 16 0 0 1 16 16v26a16 16 0 0 1-16 16H40L18 104l4-20a16 16 0 0 1-14-12V48a16 16 0 0 1 16-16Z" />
        <text x="85" y="67">Ya lo arruiné</text>
        <path className="strike" d="M26 63q30-7 59 0t60-2" pathLength="1" />
      </g>
      <g className="dots"><rect x="130" y="138" width="62" height="36" rx="16" /><circle cx="146" cy="156" r="4" /><circle cx="161" cy="156" r="4" /><circle cx="176" cy="156" r="4" /></g>
      <g className="answer">
        <path d="M54 128h122a16 16 0 0 1 16 16v26a16 16 0 0 1-14 16l4 18-22-14H54a16 16 0 0 1-16-16v-30a16 16 0 0 1 16-16Z" />
        <text x="115" y="164">Sigo con mi día</text>
      </g>
    </svg>
  );
}

/** Day 15: the needle doubts, then settles on her own way. */
function Compass() {
  return (
    <svg viewBox="0 0 200 220">
      <path className="land" d="M-120 156c44 14 78 18 112-6s60 4 92-10 40-50 78-46 40 26 158-4v144h-440Z" /><path className="land land-2" d="M-120 178c40 22 68 28 112 8s70 8 108-6 58-26 108-12 60 14 112-6v76h-440Z" />
      <path className="route" d="M18 196c30-4 28-30 56-28s36 18 62 4 22-50 46-64" />
      <circle className="stop" cx="18" cy="196" r="7" /><circle className="stop" cx="182" cy="108" r="7" />
      <g className="compass" transform="translate(92 82)"><circle r="62" /><path className="ticks" d="M0-51v10M0 41v10M-51 0h10M41 0h10" /><g className="needle"><path d="M0-40 12 0h-24Z" /><path d="M0 40-12 0h24Z" /></g><circle className="pin" r="6" /></g>
    </svg>
  );
}

/** Day 16: guided meditation, a slow breath while guilt slides into calm. */
function Calm() {
  return (
    <svg viewBox="0 0 200 220">
      <circle className="breath" cx="100" cy="88" r="80" />
      <circle className="breath breath-2" cx="100" cy="88" r="62" />
      <g className="phones"><path d="M66 96v-8a34 34 0 0 1 68 0v8" /><rect x="58" y="90" width="18" height="32" rx="9" /><rect x="124" y="90" width="18" height="32" rx="9" /></g>
      <rect className="rail" x="30" y="178" width="140" height="8" rx="4" />
      <rect className="ease" x="30" y="178" width="140" height="8" rx="4" />
      <circle className="knob" cx="170" cy="182" r="11" />
      <text x="30" y="211" className="start">Culpa</text><text x="170" y="211" className="end">Calma</text>
    </svg>
  );
}

const HEARTS = [[158, 0], [176, 1.1], [166, 2.2]] as const;
/** Day 17: the live room, and what she leaves with. */
function Live() {
  return (
      <svg viewBox="0 0 200 220">
        <rect className="window" x="6" y="12" width="188" height="122" rx="14" />
        <circle className="pip" cx="24" cy="30" r="4" />
        <text x="34" y="35" className="start live-label">En vivo</text>
        {[0, 1, 2].map((i) => (
          <g key={i} className={`seat seat-${i}`} transform={`translate(146 ${46 + i * 28})`}>
            <rect width="38" height="24" rx="6" /><circle cx="19" cy="10" r="4.5" /><path d="M10 24a9 8 0 0 1 18 0Z" />
          </g>
        ))}
        <rect className="stage" x="16" y="46" width="122" height="80" rx="8" />
        <image className="stage-logo" href="/jufit-word.svg" x="40" y="58" width="74" height="26" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} className="voice" x={50 + i * 8} y="96" width="4" height="20" rx="2" style={{ animationDelay: `${-i * 0.23}s` }} />)}
        {HEARTS.map(([x, d]) => <path key={x} className="heart" style={{ animationDelay: `${d}s` }} d={`M${x} 122c-9-6-9-14-4-14 2 0 4 2 4 4 0-2 2-4 4-4 5 0 5 8-4 14Z`} />)}
        {["Tu camino claro", "Tu plan para 2027"].map((t, i) => (
          <g key={t} className={`plan plan-${i}`} transform={`translate(8 ${154 + i * 32})`}>
            <rect width="20" height="20" rx="6" /><path d="m5 10.5 3.5 3.5 6.5-8" pathLength="1" /><text x="29" y="15" className="start">{t}</text>
          </g>
        ))}
      </svg>
  );
}

const ART: Record<number, () => React.ReactNode> = { 13: Resign, 14: Talk, 15: Compass, 16: Calm, 17: Live };

/** Small looping scene for each day; it only plays while it is on screen. */
export function DayArt({ date }: { date: number }) {
  const Scene = ART[date];
  return <div className={`art art-${date}`} data-view aria-hidden="true"><Scene /></div>;
}
