import { Helmet } from "react-helmet";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/manrope";
import styles from "./Hehk.module.scss";
import Footer from "@/components/Layout/Footer";
import CompareSlider from "./components/CompareSlider";
import SketchPair from "./components/SketchPair";
import HomeScreen from "@/assets/images/hehk/home.png";
import DuelScreen from "@/assets/images/hehk/duel.png";

// DRAFT (spike): look-and-feel only. Copy is placeholder written from the
// brainstorm, sketches and FartKollen screens are placeholders.

const PART_ONE_TURNS = [
  {
    title: "Running, not everything",
    assumed: "Friends asked for cycling and other sports, so I added them.",
    saw: "Once it was live, it was too much at once. Nothing stood out.",
    changed: "I went back to running only.",
  },
  {
    title: "From today, not forever",
    assumed: "Importing everyone's full running history would be fun to look at.",
    saw: "In use, lifetime numbers became irrelevant. Nobody was playing.",
    changed: "Only runs after signup count, so everyone starts the game together.",
  },
  {
    title: "The duel is the game",
    assumed: "XP, levels and the map were the heart of the app.",
    saw: "What my friends and I kept coming back to was challenging each other.",
    changed: "Duels became the core, front and centre on the home screen.",
  },
];

const PART_TWO_TURNS = [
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

const HehkPage = () => {
  return (
    <div className={styles.page}>
      <Helmet>
        <title>hehk – From idea to production | Jakob Kitzing</title>
      </Helmet>

      {/* HERO: full hehk look */}
      <header className={`${styles.cobalt} ${styles.hero}`}>
        <div className={styles.heroInner}>
          <div className={styles.heroText}>
            <p className={styles.eyebrow}>Case study · 2026</p>
            <h1 className={styles.display}>
              From a <span className={styles.accentLight}>playful</span> idea to an
              app in production
            </h1>
            <p className={styles.promise}>
              I built a running game by designing with AI in short loops with my
              friends, instead of long rounds of polished mockups.
            </p>
            <p className={styles.summary}>
              What began as a fun experiment, coding an idea together with Claude,
              turned into a real app once my friends started using it and showed
              me what actually mattered. Along the way I learned that the fastest
              route to a good product isn't a perfect design, but getting
              something in front of people early and listening closely.
            </p>
            <a
              className={styles.liveLink}
              href="https://hehk.run"
              target="_blank"
              rel="noopener noreferrer"
            >
              Live on iPhone and Android · hehk.run ↗
            </a>
          </div>
          <div className={styles.heroPhone}>
            <CompareSlider
              topSrc={HomeScreen}
              topAlt="hehk home screen: level, weekly goals and duels"
            />
          </div>
        </div>
      </header>

      {/* PART 1: workbench */}
      <section className={styles.paper} id="part-1">
        <div className={styles.column}>
          <p className={styles.eyebrowDark}>Part 1 · Playing with an idea</p>
          <h2 className={styles.heading}>
            It started as <span className={styles.accentDark}>play</span>
          </h2>
          <p>
            FartKollen was never meant to be a product. It was a fun idea I wanted
            to try: what if my runs felt like a game? I explored it the way I'd
            explore a sketch, by building it together with Claude, mixing quick AI
            prototypes with my own rough drawings whenever I wanted a detail to
            look or feel a certain way.
          </p>
          <p>
            Within days, my friends and I were using it for real. That's where it
            got interesting, because real use kept proving my assumptions wrong.
          </p>
        </div>

        <div className={styles.turns}>
          {PART_ONE_TURNS.map((t, i) => (
            <article key={t.title} className={styles.turnCard}>
              <span className={styles.turnNumber}>0{i + 1}</span>
              <h3>{t.title}</h3>
              <dl>
                <dt>I assumed</dt>
                <dd>{t.assumed}</dd>
                <dt>Then I saw</dt>
                <dd>{t.saw}</dd>
                <dt>So I changed</dt>
                <dd>{t.changed}</dd>
              </dl>
            </article>
          ))}
        </div>

        <div className={styles.moment}>
          <SketchPair
            sketchLabel="Early dashboard sketch"
            resultAlt="FartKollen dashboard"
            caption="I sketched how I wanted the dashboard to feel, then built it with Claude in an afternoon."
          />
        </div>
      </section>

      {/* PART 2: back to cobalt */}
      <section className={`${styles.cobalt} ${styles.partTwo}`} id="part-2">
        <div className={styles.column}>
          <p className={styles.eyebrow}>Part 2 · Building the product</p>
          <h2 className={styles.heading}>
            Then it had to <span className={styles.accentLight}>work</span>
          </h2>
          <p>
            Before going further, I looked at where the idea would fit among
            existing running apps. Nothing quite like it existed. That's when play
            turned into intent: I started over in a new codebase, with a tech
            stack chosen for production, first as a web app and then as the
            mobile app it is today.
          </p>
          <ol className={styles.steps}>
            <li>FartKollen</li>
            <li>Market check</li>
            <li>Web app</li>
            <li>iPhone &amp; Android</li>
          </ol>
          <p>
            The loops didn't stop when the work got serious. People kept using
            it, and I kept changing it.
          </p>
        </div>

        <div className={styles.turnsGrid}>
          {PART_TWO_TURNS.map((t) => (
            <article key={t.title} className={styles.glassCard}>
              <h3>{t.title}</h3>
              <p>{t.text}</p>
            </article>
          ))}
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

      {/* CLOSING */}
      <section className={styles.closing} id="closing">
        <div className={`${styles.cobalt} ${styles.closingCard}`}>
          <h2 className={styles.heading}>
            Where I think UX is <span className={styles.accentLight}>heading</span>
          </h2>
          <p>
            AI raises the floor on interfaces. Good-looking screens are no longer
            the hard part. What matters is knowing what to build: short feedback
            loops, staying close to the people you build for, and the judgment to
            choose between the many good options AI can produce.
          </p>
          <a
            className={styles.cta}
            href="https://hehk.run"
            target="_blank"
            rel="noopener noreferrer"
          >
            See hehk ↗
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HehkPage;
