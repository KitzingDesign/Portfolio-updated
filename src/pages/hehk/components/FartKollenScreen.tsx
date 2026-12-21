import styles from "./FartKollenScreen.module.scss";

// PLACEHOLDER: a hand-built approximation of FartKollen's dark dashboard
// (lime accent, sport switcher, lifetime distance). Replace with a real
// screenshot of the live app.
const FartKollenScreen = () => (
  <div className={styles.screen}>
    <div className={styles.status}>9:41</div>
    <div className={styles.brand}>FartKollen</div>
    <div className={styles.sports}>
      <span className={styles.active}>Run</span>
      <span>Bike</span>
      <span>Swim</span>
      <span>All</span>
    </div>
    <div className={styles.card}>
      <div className={styles.label}>Lifetime distance</div>
      <div className={styles.stat}>
        4 812<small> km</small>
      </div>
      <div className={styles.sub}>Imported from Strava since 2014</div>
    </div>
    <div className={styles.row}>
      <div className={styles.card}>
        <div className={styles.label}>Level</div>
        <div className={styles.stat}>23</div>
      </div>
      <div className={styles.card}>
        <div className={styles.label}>Countries</div>
        <div className={styles.stat}>7</div>
      </div>
    </div>
    <div className={styles.card}>
      <div className={styles.label}>Leaderboard · Bike</div>
      {["Jakob", "Erik", "Sara"].map((n, i) => (
        <div key={n} className={styles.lb}>
          <span>
            {i + 1}. {n}
          </span>
          <span>{[312, 284, 190][i]} km</span>
        </div>
      ))}
    </div>
    <div className={styles.tag}>placeholder</div>
  </div>
);

export default FartKollenScreen;
