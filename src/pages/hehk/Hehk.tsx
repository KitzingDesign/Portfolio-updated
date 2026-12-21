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

// DRAFT (spike). Copy is placeholder written from the brainstorm for Jakob
// to rewrite. Sketches and the FartKollen screen are placeholders.

const PART_ONE = [
  {
    title: "Running, not everything",
    text: "Friends asked for cycling and other sports, so I added them. Once it was live, it was too much at once and nothing stood out. I went back to running only.",
  },
  {
    title: "From today, not forever",
    text: "Importing everyone's full running history seemed fun to look at. In use, the lifetime numbers became irrelevant. Now only runs after signup count, so everyone starts the game together.",
  },
  {
    title: "The duel is the game",
    text: "I thought XP, levels and the map were the heart of the app. What my friends and I kept coming back to was challenging each other, so duels became the core, front and centre on the home screen.",
  },
];

const PART_TWO = [
  {
    title: "Fair duels",
    text: "Friends at different levels couldn't duel on equal terms. Fair mode measures each runner against their own normal effort, so a beginner can beat a marathoner.",
  },
  {
    title: "Weekly goals",
    text: "Three personal goals every week keep people engaged without having to duel all the time.",
  },
  {
    title: "The watch you have",
    text: "It started as Garmin only. People wanted their own devices, so Apple Health and Health Connect followed.",
  },
  {
    title: "Less, but clearer",
    text: "Screen by screen, decluttering and restructuring until every view had one job.",
  },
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
              I built a running game by designing with AI in short loops with my
              friends, instead of long rounds of polished mockups.
            </p>
            <p className={styles.summaryMore}>
              What began as a fun experiment, coding an idea together with
              Claude, turned into a real app once my friends started using it
              and showed me what actually mattered. Along the way I learned that
              the fastest route to a good product isn't a perfect design, but
              getting something in front of people early and listening closely.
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
            Instead of polishing mockups before anyone had seen them, I worked
            in short loops. Claude helped me shape the idea and build working
            prototypes in hours. My own sketches decided the details whenever I
            wanted something to look or feel a certain way. And real use, with
            friends on their own runs, decided what stayed.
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
            FartKollen was never meant to be a product. It was a fun idea I
            wanted to try: what if my runs felt like a game? I explored it the
            way I'd explore a sketch, by building it together with Claude,
            mixing quick AI prototypes with my own rough drawings.
          </p>
          <p>
            Within days, my friends and I were using it for real. That's where
            it got interesting, because real use kept proving my assumptions
            wrong.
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
            caption="I sketched how I wanted the dashboard to feel, then built it with Claude in an afternoon."
          />
        </div>
      </section>

      <section className={`${styles.cobalt} ${styles.partTwo}`} id="part-2">
        <div className={styles.column}>
          <h2 className={styles.heading}>
            Then it had to <span className={styles.accentLight}>work</span>
          </h2>
          <p>
            Before going further, I looked at where the idea would fit among
            existing running apps. Nothing quite like it existed. That's when
            play turned into intent: I started over in a new codebase, with a
            tech stack chosen for production, first as a web app and then as the
            mobile app it is today.
          </p>
          <ol className={styles.steps}>
            {STEPS.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
          <p>
            The loops didn't stop when the work got serious. People kept using
            it, and I kept changing it.
          </p>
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
            caption="The duel screen went through the most rounds, because it became the heart of the app."
          />
        </div>
        <p className={styles.proof}>
          Live on iPhone and Android, and now working on scaling.
        </p>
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
