import { useCallback, useRef, useState } from "react";
import styles from "./CompareSlider.module.scss";
import FartKollenDashboard from "@/assets/images/hehk/fartkollen-dashboard.png";

interface CompareSliderProps {
  topSrc: string;
  topAlt: string;
}

// A phone showing hehk., with FartKollen peeking in from the right. Dragging
// the vertical handle left (or the arrow keys on it) reveals more of
// FartKollen underneath.
const CompareSlider = ({ topSrc, topAlt }: CompareSliderProps) => {
  const [pos, setPos] = useState(88);
  const screenRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const setFromClientX = useCallback((clientX: number) => {
    const rect = screenRef.current?.getBoundingClientRect();
    if (!rect) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(100, Math.max(0, pct)));
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    dragging.current = true;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    setFromClientX(e.clientX);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (dragging.current) setFromClientX(e.clientX);
  };
  const onPointerUp = () => {
    dragging.current = false;
  };
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - 5));
    if (e.key === "ArrowRight") setPos((p) => Math.min(100, p + 5));
  };

  return (
    <div className={styles.wrap}>
      <div className={styles.phone}>
        <div
          ref={screenRef}
          className={styles.screen}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
        >
          <img
            className={styles.under}
            src={FartKollenDashboard}
            alt="FartKollen dashboard: level, XP and a leaderboard"
            draggable={false}
          />
          <img
            className={styles.top}
            src={topSrc}
            alt={topAlt}
            draggable={false}
            style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
          />
          <div
            className={styles.handle}
            style={{ left: `${pos}%` }}
            role="slider"
            tabIndex={0}
            aria-label="Compare hehk. with FartKollen, where it started"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(pos)}
            onKeyDown={onKeyDown}
          >
            <span className={styles.knob} aria-hidden>
              ‹ ›
            </span>
          </div>
        </div>
        <span className={styles.island} aria-hidden />
      </div>
      <div className={styles.labels} aria-hidden>
        <span className={styles.label}>
          <strong>hehk.</strong>
          December 2026
        </span>
        <span className={styles.label}>
          <strong>FartKollen</strong>
          July 2026
        </span>
      </div>
    </div>
  );
};

export default CompareSlider;
