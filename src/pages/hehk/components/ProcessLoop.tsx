import styles from "./ProcessLoop.module.scss";

// The way of working as two loops joined by the market check: FartKollen,
// where the idea was found, then hehk., where the product was shaped.
// Drawn in SVG so arrows and labels stay locked together at any size; small
// screens get the same content as a plain list instead.

interface Station {
  title: string;
  sub: string;
}

interface Loop {
  name: string;
  phase: string;
  stations: Station[];
}

const LOOPS: Loop[] = [
  {
    name: "FartKollen",
    phase: "finding the idea",
    stations: [
      { title: "Brainstorm", sub: "the idea, together with AI" },
      { title: "AI prototype", sub: "working in hours" },
      { title: "Try it", sub: "me and close friends" },
      { title: "Cut & refocus", sub: "keep what was fun" },
    ],
  },
  {
    name: "hehk.",
    phase: "shaping the product",
    stations: [
      { title: "Sketch", sub: "the details, by hand" },
      { title: "Prototype", sub: "in the real tech stack" },
      { title: "Real users", sub: "friends, on their own runs" },
      { title: "Refine", sub: "content and design" },
    ],
  },
];

const BRIDGE = { title: "Market check", sub: "is this unique?" };

const CY = 240;
const R = 115;
const CENTERS = [300, 900];
const ANGLES = [-135, -45, 45, 135]; // top-left first, then clockwise
const GAP = 16; // degrees left open around each station

const point = (cx: number, deg: number, r = R) => {
  const rad = (deg * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: CY + r * Math.sin(rad) };
};

const arc = (cx: number, from: number, to: number) => {
  const a = point(cx, from + GAP);
  const b = point(cx, to - GAP);
  return `M ${a.x} ${a.y} A ${R} ${R} 0 0 1 ${b.x} ${b.y}`;
};

const describe = () =>
  LOOPS.map(
    (l) =>
      `${l.name}, ${l.phase}: ${l.stations.map((s) => s.title.toLowerCase()).join(", ")}, and round again.`,
  ).join(` Then a ${BRIDGE.title.toLowerCase()}. `);

const ProcessLoop = () => (
  <figure className={styles.figure}>
    <svg
      className={styles.svg}
      viewBox="0 70 1200 340"
      role="img"
      aria-label={describe()}
    >
      <defs>
        <marker
          id="loop-arrow"
          viewBox="0 0 10 10"
          refX="7"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M0,0 L10,5 L0,10 z" className={styles.arrowHead} />
        </marker>
      </defs>

      {LOOPS.map((loop, li) => {
        const cx = CENTERS[li];
        return (
          <g key={loop.name}>
            {ANGLES.map((a, i) => (
              <path
                key={i}
                d={arc(cx, a, ANGLES[(i + 1) % 4] + (i === 3 ? 360 : 0))}
                className={styles.loopPath}
                markerEnd="url(#loop-arrow)"
              />
            ))}

            <text x={cx} y={CY - 2} className={styles.name}>
              {loop.name}
            </text>
            <text x={cx} y={CY + 22} className={styles.center}>
              {loop.phase}
            </text>

            {loop.stations.map((s, i) => {
              const a = ANGLES[i];
              const p = point(cx, a);
              const l = point(cx, a, R + 26);
              const anchor =
                Math.cos((a * Math.PI) / 180) > 0 ? "start" : "end";
              const top = Math.sin((a * Math.PI) / 180) < 0;
              const y = top ? l.y - 16 : l.y + 14;
              return (
                <g key={s.title}>
                  <circle cx={p.x} cy={p.y} r="8" className={styles.dot} />
                  <text
                    x={l.x}
                    y={y}
                    textAnchor={anchor}
                    className={styles.title}
                  >
                    {s.title}
                  </text>
                  <text
                    x={l.x}
                    y={y + 21}
                    textAnchor={anchor}
                    className={styles.sub}
                  >
                    {s.sub}
                  </text>
                </g>
              );
            })}
          </g>
        );
      })}

      {/* The market check joins the two loops */}
      <path
        d={`M ${CENTERS[0] + R + 22} ${CY} L ${CENTERS[1] - R - 22} ${CY}`}
        className={styles.bridgePath}
        markerEnd="url(#loop-arrow)"
      />
      <text x={600} y={CY - 16} className={styles.bridgeTitle}>
        {BRIDGE.title}
      </text>
      <text x={600} y={CY + 30} className={styles.center}>
        {BRIDGE.sub}
      </text>
    </svg>

    {/* Small screens: the same loops as a list */}
    <div className={styles.list} aria-hidden>
      {LOOPS.map((loop, li) => (
        <div key={loop.name}>
          {li === 1 && (
            <p className={styles.listBridge}>
              <strong>{BRIDGE.title}</strong> {BRIDGE.sub}
            </p>
          )}
          <div className={styles.listLoop}>
            <p className={styles.listName}>
              {loop.name} <span>{loop.phase}</span>
            </p>
            <ol>
              {loop.stations.map((s) => (
                <li key={s.title}>
                  <strong>{s.title}</strong>
                  <span>{s.sub}</span>
                </li>
              ))}
            </ol>
            <p className={styles.listAgain}>↻ and round again</p>
          </div>
        </div>
      ))}
    </div>
  </figure>
);

export default ProcessLoop;
