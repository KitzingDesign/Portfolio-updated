import styles from "./SketchPair.module.scss";

interface SketchPairProps {
  sketchSrc?: string;
  sketchLabel: string;
  resultSrc?: string;
  resultAlt: string;
  caption: string;
  tone?: "paper" | "cobalt";
}

// Your sketch next to what it became. Without a sketchSrc it shows a
// placeholder card so the layout can be judged before the scans exist.
const SketchPair = ({
  sketchSrc,
  sketchLabel,
  resultSrc,
  resultAlt,
  caption,
  tone = "paper",
}: SketchPairProps) => (
  <figure className={`${styles.pair} ${styles[tone]}`}>
    <div className={styles.sketch}>
      {sketchSrc ? (
        <img src={sketchSrc} alt={sketchLabel} loading="lazy" />
      ) : (
        <div className={styles.placeholder}>
          <span>Sketch goes here</span>
          <small>{sketchLabel}</small>
        </div>
      )}
    </div>
    <div className={styles.arrow} aria-hidden>
      →
    </div>
    <div className={styles.result}>
      {resultSrc ? (
        <div className={styles.phone}>
          <img src={resultSrc} alt={resultAlt} loading="lazy" />
        </div>
      ) : (
        <div className={styles.placeholder}>
          <span>Screen goes here</span>
          <small>{resultAlt}</small>
        </div>
      )}
    </div>
    <figcaption className={styles.caption}>{caption}</figcaption>
  </figure>
);

export default SketchPair;
