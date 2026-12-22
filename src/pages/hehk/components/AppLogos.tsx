import "@fontsource/space-grotesk/latin-700.css";
import styles from "./AppLogos.module.scss";

// The two apps' marks as they look in their own code.

// FartKollen's mark: the app's running mascot in a circle next to the name
// in Space Grotesk, as in its own code (where the name reads "Fartkontroll";
// the page uses FartKollen throughout). The mascot's circle colour points at
// a CSS variable the app never defines, so in the app it shows dark; it's
// drawn that way here too.
export const FartKollenLogo = () => (
  <span className={styles.fart} role="img" aria-label="FartKollen">
    <svg viewBox="0 0 100 100" className={styles.mascot} aria-hidden>
      <circle cx="50" cy="50" r="50" fill="#12161c" />
      <g
        fill="none"
        stroke="#fdf8f0"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M46,58 L34,54 L26,66" />
        <path d="M46,58 L54,72 L66,78" />
        <path d="M56,40 L66,42 L74,34" />
        <path d="M56,40 L46,46 L38,40" />
        <path d="M58,36 L46,58" />
      </g>
      <circle cx="62" cy="30" r="8" fill="#fdf8f0" />
    </svg>
    <span aria-hidden>FartKollen</span>
  </span>
);

// hehk.'s wordmark: "hehk" with the dot drawn as a round, blue circle.
export const HehkLogo = () => (
  <span className={styles.hehk} role="img" aria-label="hehk.">
    <span aria-hidden>hehk</span>
    <span aria-hidden className={styles.dot} />
  </span>
);
