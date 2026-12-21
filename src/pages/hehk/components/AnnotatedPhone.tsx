import { ReactNode } from "react";
import styles from "./AnnotatedPhone.module.scss";

export interface Callout {
  /** Point on the screen the line ends at, in % of the screen. */
  x: number;
  y: number;
  side: "left" | "right";
  title: string;
  text: string;
}

interface AnnotatedPhoneProps {
  screen: ReactNode;
  callouts: Callout[];
  label: string;
}

// A phone with callout lines pointing at parts of the screen, in the same
// style as the Calmifly page: blue title, short text, a line ending in a
// ring on the screen. On narrow screens the lines drop and the callouts
// stack under the phone.
const AnnotatedPhone = ({ screen, callouts, label }: AnnotatedPhoneProps) => (
  <figure className={styles.figure}>
    <div className={styles.stage}>
      <span className={styles.label}>{label}</span>
      <div className={styles.phone}>
        <div className={styles.screen}>{screen}</div>
        {callouts.map((c) => (
          <div
            key={c.title}
            className={`${styles.callout} ${styles[c.side]}`}
            style={
              c.side === "left"
                ? { top: `${c.y}%`, right: `${100 - c.x}%` }
                : { top: `${c.y}%`, left: `${c.x}%` }
            }
          >
            <div className={styles.note}>
              <strong>{c.title}</strong>
              <span>{c.text}</span>
            </div>
            <span className={styles.line} aria-hidden />
            <span className={styles.ring} aria-hidden />
          </div>
        ))}
      </div>
    </div>
    <ul className={styles.list}>
      {callouts.map((c) => (
        <li key={c.title}>
          <strong>{c.title}</strong>
          <span>{c.text}</span>
        </li>
      ))}
    </ul>
  </figure>
);

export default AnnotatedPhone;
