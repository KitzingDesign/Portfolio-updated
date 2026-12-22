import styles from "./ProcessLoop.module.scss";

// The way of working as one loop: sketch → AI prototype → real use →
// what I saw → change, and round again.
// Drawn in SVG so the arrows and labels stay locked together at any size.

const STATIONS = [
  { title: "Sketch", sub: "by hand, the details I care about" },
  { title: "AI prototype", sub: "working in hours" },
  { title: "Real use", sub: "friends, on their own runs" },
  { title: "What I saw", sub: "where it fell flat" },
  { title: "Change", sub: "cut, adjust, go again" },
];

const CX = 400;
const CY = 250;
const R = 150;
const START = -90; // first station at the top, then clockwise
const STEP = 360 / STATIONS.length;
const GAP = 14; // degrees left open around each station

const point = (deg: number, r = R) => {
  const rad = (deg * Math.PI) / 180;
  return { x: CX + r * Math.cos(rad), y: CY + r * Math.sin(rad) };
};

const arc = (from: number, to: number) => {
  const a = point(from + GAP);
  const b = point(to - GAP);
  return `M ${a.x} ${a.y} A ${R} ${R} 0 0 1 ${b.x} ${b.y}`;
};

const ProcessLoop = () => {
  const angles = STATIONS.map((_, i) => START + i * STEP);

  return (
    <figure className={styles.figure}>
      <svg
        className={styles.svg}
        viewBox="0 30 800 450"
        role="img"
        aria-label="A loop: sketch, AI prototype, real use, what I saw, change, and round again."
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

        {/* The loop */}
        {angles.map((a, i) => (
          <path
            key={i}
            d={arc(
              a,
              angles[(i + 1) % angles.length] +
                (i === angles.length - 1 ? 360 : 0),
            )}
            className={styles.loopPath}
            markerEnd="url(#loop-arrow)"
          />
        ))}

        <text x={CX} y={CY + 8} className={styles.center}>
          and again
        </text>

        {STATIONS.map((s, i) => {
          const a = angles[i];
          const p = point(a);
          const l = point(a, R + 30);
          const cos = Math.cos((a * Math.PI) / 180);
          const anchor =
            Math.abs(cos) < 0.2 ? "middle" : cos > 0 ? "start" : "end";
          const dy = i === 0 ? -18 : 0;
          return (
            <g key={s.title}>
              <circle cx={p.x} cy={p.y} r="9" className={styles.dot} />
              <text
                x={l.x}
                y={l.y + dy}
                textAnchor={anchor}
                className={styles.title}
              >
                {s.title}
              </text>
              <text
                x={l.x}
                y={l.y + dy + 22}
                textAnchor={anchor}
                className={styles.sub}
              >
                {s.sub}
              </text>
            </g>
          );
        })}
      </svg>
    </figure>
  );
};

export default ProcessLoop;
