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
