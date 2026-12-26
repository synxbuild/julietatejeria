const WEEK = [["L", 104], ["M", 96], ["M", 74], ["J", 20], ["V", 10], ["S", 6], ["D", 6]] as const;

/** Day 13: a look back at the week, until the lens finds the day she left herself for later. */
function Review() {
  return (
    <svg viewBox="0 0 200 220">
      {WEEK.map(([day, w], i) => (
        <g key={i} className={`week-row${i === 3 ? " found" : ""}`} transform={`translate(18 ${20 + i * 27})`}>
          <text x="6" y="13">{day}</text>
          <rect className="rail" x="28" y="3" width="136" height="12" rx="6" />
          <rect className="bar" x="28" y="3" width={w} height="12" rx="6" style={{ animationDelay: `${i * 0.12}s` }} />
        </g>
      ))}
      <g className="lens"><circle cx="70" cy="110" r="25" /><path d="m88 128 19 19" /></g>
      <g className="tag-here"><rect x="112" y="95" width="68" height="28" rx="14" /><text x="146" y="114">Aquí</text></g>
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

/** Day 15: a slow breath around the plate while guilt slides into calm. */
function Calm() {
  return (
    <svg viewBox="0 0 200 220">
      <circle className="breath" cx="100" cy="88" r="80" />
      <circle className="breath breath-2" cx="100" cy="88" r="68" />
      <image href="/img/plate-2.webp" x="44" y="32" width="112" height="112" />
      <rect className="rail" x="30" y="178" width="140" height="8" rx="4" />
      <rect className="ease" x="30" y="178" width="140" height="8" rx="4" />
      <circle className="knob" cx="170" cy="182" r="11" />
      <text x="30" y="211" className="start">Culpa</text><text x="170" y="211" className="end">Calma</text>
    </svg>
  );
}

/** Day 16: ten minutes of movement at home, on a timer. */
function Move() {
  return (
    <>
      <svg viewBox="0 0 200 220">
        <circle className="rail-ring" cx="100" cy="92" r="78" />
        <circle className="ring" cx="100" cy="92" r="78" pathLength="1" />
        <g className="jumper">
          <path className="hair" d="M108 46q12 6 9 20" />
          <circle cx="100" cy="50" r="11" />
          <path className="torso" d="M100 72v28" />
          <path className="limb arm-l" d="M94 71v32" /><path className="limb arm-r" d="M106 71v32" />
          <path className="limb leg-l" d="M97 102v38" /><path className="limb leg-r" d="M103 102v38" />
        </g>
      </svg>
      <p className="count" />
    </>
  );
}

const HEARTS = [[158, 0], [176, 1.1], [166, 2.2]] as const;
/** Day 17: the live room, and the two plans she leaves with. */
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
        {["Plan para el lunes", "Otro, por si se complica"].map((t, i) => (
          <g key={t} className={`plan plan-${i}`} transform={`translate(8 ${154 + i * 32})`}>
            <rect width="20" height="20" rx="6" /><path d="m5 10.5 3.5 3.5 6.5-8" pathLength="1" /><text x="29" y="15" className="start">{t}</text>
          </g>
        ))}
      </svg>
  );
}

const ART: Record<number, () => React.ReactNode> = { 13: Review, 14: Talk, 15: Calm, 16: Move, 17: Live };

/** Small looping scene for each day; it only plays while it is on screen. */
export function DayArt({ date }: { date: number }) {
  const Scene = ART[date];
  return <div className={`art art-${date}`} data-view aria-hidden="true"><Scene /></div>;
}
