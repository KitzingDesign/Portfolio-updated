import { Helmet } from "react-helmet";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/manrope";
import styles from "./Hehk.module.scss";
import Footer from "@/components/Layout/Footer";
import CompareSlider from "./components/CompareSlider";
import ProcessLoop from "./components/ProcessLoop";
import SketchPair from "./components/SketchPair";
import HomeScreen from "@/assets/images/hehk/home.png";
import DuelScreen from "@/assets/images/hehk/duel.png";

// DRAFT (spike). All copy is a short placeholder for Jakob to rewrite.
// Sketches and the FartKollen screen are placeholders.

const PART_ONE = [
  {
    title: "Running only",
    text: "Friends wanted cycling too. Once live, it was too much at once.",
  },
  {
    title: "From signup",
    text: "Years of imported runs looked fun. Nobody played with them.",
  },
  {
    title: "Duels first",
    text: "Challenging each other was what we kept coming back to.",
  },
];

const PART_TWO = [
  {
    title: "Fair duels",
    text: "Measured against your own normal effort, so a beginner can beat a marathoner.",
  },
  { title: "Weekly goals", text: "Something to chase between duels." },
  {
    title: "Any watch",
    text: "From Garmin only to Apple Health and Health Connect.",
  },
  { title: "Less on screen", text: "Each view cut down to one job." },
];

const STEPS = ["FartKollen", "Market check", "Web app", "iPhone & Android"];

const HehkPage = () => {
  return (
    <div className={styles.page}>
      <Helmet>
        <title>hehk – From idea to production | Jakob Kitzing</title>
      </Helmet>

      <header className={`${styles.cobalt} ${styles.hero}`}>
        <div className={styles.heroInner}>
          <div className={styles.heroText}>
            <h1 className={styles.display}>
              From a <span className={styles.accentLight}>playful</span> idea to
              an app in production
            </h1>
            <p className={styles.summary}>
              hehk is a running game I designed with AI, in short loops with my
              friends instead of long rounds of polished mockups.
            </p>
            <a
              className={styles.liveLink}
              href="https://hehk.run"
              target="_blank"
              rel="noopener noreferrer"
            >
              hehk.run ↗
            </a>
          </div>
          <div className={styles.heroPhone}>
            <CompareSlider
              topSrc={HomeScreen}
              topAlt="hehk home screen: level, duels and weekly goals"
            />
          </div>
        </div>
      </header>

      <section className={styles.process}>
        <div className={styles.column}>
          <h2 className={styles.heading}>
            How I <span className={styles.accentDark}>worked</span>
          </h2>
          <p>
            Claude helped me shape the idea and build prototypes in hours. My
            own sketches decided the details. Real use decided what stayed.
          </p>
        </div>
        <ProcessLoop />
      </section>

      <section className={styles.muted} id="part-1">
        <div className={styles.column}>
          <h2 className={styles.heading}>
            It started as <span className={styles.accentDark}>play</span>
          </h2>
          <p>
            FartKollen was a fun idea, built with Claude, never meant to ship.
            My friends and I used it anyway, and proved me wrong three times.
          </p>
          <dl className={styles.turns}>
            {PART_ONE.map((t) => (
              <div key={t.title}>
                <dt>{t.title}</dt>
                <dd>{t.text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className={styles.moment}>
          <SketchPair
            sketchLabel="Early dashboard sketch"
            resultAlt="FartKollen dashboard"
            caption="Placeholder caption: what I was after with this sketch."
          />
        </div>
      </section>

      <section className={`${styles.cobalt} ${styles.partTwo}`} id="part-2">
        <div className={styles.column}>
          <h2 className={styles.heading}>
            Then it had to <span className={styles.accentLight}>work</span>
          </h2>
          <p>
            Nothing like it existed, so I started over with a stack built for
            production. The loops kept going.
          </p>
          <ol className={styles.steps}>
            {STEPS.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
          <dl className={`${styles.turns} ${styles.turnsLight}`}>
            {PART_TWO.map((t) => (
              <div key={t.title}>
                <dt>{t.title}</dt>
                <dd>{t.text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className={styles.moment}>
          <SketchPair
            tone="cobalt"
            sketchLabel="Duel screen sketch"
            resultSrc={DuelScreen}
            resultAlt="A 7-day distance duel in hehk"
            caption="Placeholder caption: the duel screen went through the most rounds."
          />
        </div>
        <p className={styles.proof}>Live on iPhone and Android. Now scaling.</p>
      </section>

      <section className={styles.closing}>
        <div className={styles.column}>
          <h2 className={styles.heading}>Where I think UX is heading</h2>
          <p>
            When good interfaces are cheap to make, making them stops being the
            hard part. What matters is knowing what to build.
          </p>
          <p>
            I think the teams that win will work in short loops, stay close to
            the people they build for, and keep checking what those people
            actually want.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HehkPage;
