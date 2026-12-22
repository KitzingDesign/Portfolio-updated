import type { ReactNode } from "react";
import { FartKollenLogo, HehkLogo } from "./AppLogos";
import styles from "./ProcessLoop.module.scss";

// The way of working as two loops, each marked with its app's own logo:
// FartKollen, where the idea was found, then hehk., where the product was
// shaped.
// Drawn in SVG so arrows and labels stay locked together at any size; small
// screens get the same content as a plain list instead.

interface Station {
  title: string;
  sub: string;
}

interface Loop {
  name: string;
  logo: ReactNode;
  phase: string;
  stations: Station[];
}

const LOOPS: Loop[] = [
  {
    name: "FartKollen",
    logo: <FartKollenLogo />,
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
    logo: <HehkLogo />,
    phase: "shaping the product",
    stations: [
      { title: "Sketch", sub: "the details, by hand" },
      { title: "Prototype", sub: "in the real tech stack" },
      { title: "Real users", sub: "friends, on their own runs" },
      { title: "Refine", sub: "content and design" },
    ],
  },
];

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
  ).join(" Then ");

// One loop for small screens: a small circle with numbered stops that
// match the step list beside it.
const M = { cx: 100, cy: 100, r: 72, gap: 22 };

const mPoint = (deg: number) => {
  const rad = (deg * Math.PI) / 180;
  return { x: M.cx + M.r * Math.cos(rad), y: M.cy + M.r * Math.sin(rad) };
};

const mArc = (from: number, to: number) => {
  const a = mPoint(from + M.gap);
  const b = mPoint(to - M.gap);
  return `M ${a.x} ${a.y} A ${M.r} ${M.r} 0 0 1 ${b.x} ${b.y}`;
};

const MiniLoop = ({ loop }: { loop: Loop }) => (
  <svg className={styles.mini} viewBox="0 0 200 200">
    <defs>
      <marker
        id={`mini-arrow-${loop.name}`}
        viewBox="0 0 10 10"
        refX="7"
        refY="5"
        markerWidth="6"
        markerHeight="6"
        orient="auto-start-reverse"
      >
        <path d="M0,0 L10,5 L0,10 z" className={styles.arrowHead} />
      </marker>
    </defs>
    {ANGLES.map((a, i) => (
      <path
        key={i}
        d={mArc(a, ANGLES[(i + 1) % 4] + (i === 3 ? 360 : 0))}
        className={styles.loopPath}
        markerEnd={`url(#mini-arrow-${loop.name})`}
      />
    ))}
    {ANGLES.map((a, i) => {
      const p = mPoint(a);
      return (
        <g key={i}>
          <circle cx={p.x} cy={p.y} r="17" className={styles.miniDot} />
          <text x={p.x} y={p.y + 6.5} className={styles.num}>
            {i + 1}
          </text>
        </g>
      );
    })}
    <text x={M.cx} y={M.cy + 12} className={styles.again}>
      ↻
    </text>
  </svg>
);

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

            <foreignObject x={cx - 95} y={CY - 34} width="190" height="72">
              <div className={styles.centerBox}>
                <span className={styles.logo}>{loop.logo}</span>
                <span className={styles.phase}>{loop.phase}</span>
              </div>
            </foreignObject>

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

      {/* From the first loop to the second */}
      <path
        d={`M ${CENTERS[0] + R + 40} ${CY} L ${CENTERS[1] - R - 40} ${CY}`}
        className={styles.bridgePath}
        markerEnd="url(#loop-arrow)"
      />
    </svg>

    {/* Small screens: per loop, the logo on top, then a small circle with
        numbered stops beside the matching step list; loops stacked */}
    <div className={styles.list} aria-hidden>
      {LOOPS.map((loop, li) => (
        <div key={loop.name}>
          {li === 1 && (
            <svg className={styles.listBridge} viewBox="0 0 20 40">
              <path d="M10 2 L10 28" className={styles.bridgePath} />
              <path d="M4 27 L10 37 L16 27 z" className={styles.arrowHead} />
            </svg>
          )}
          <div className={styles.card}>
            <div className={styles.cardHead}>
              <span className={styles.cardLogo}>{loop.logo}</span>
              <span className={styles.cardPhase}>{loop.phase}</span>
            </div>
            <div className={styles.cardBody}>
              <MiniLoop loop={loop} />
              <ol className={styles.steps}>
                {loop.stations.map((s) => (
                  <li key={s.title}>
                    <strong>{s.title}</strong>
                    <span>{s.sub}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      ))}
    </div>
  </figure>
);

export default ProcessLoop;
