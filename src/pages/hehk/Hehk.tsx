import { Helmet } from "react-helmet";
import styles from "./Hehk.module.scss";
import Footer from "@/components/Layout/Footer";
import CompareSlider from "./components/CompareSlider";
import AnnotatedPhone, { Callout } from "./components/AnnotatedPhone";
import FartKollenScreen from "./components/FartKollenScreen";
import HomeScreen from "@/assets/images/hehk/home.png";

// DRAFT (spike): copy is placeholder written from the brainstorm; the
// FartKollen screen and sketches are placeholders.

const FARTKOLLEN_CALLOUTS: Callout[] = [
  {
    x: 30,
    y: 17,
    side: "right",
    title: "Running only",
    text: "Friends asked for cycling and swimming. Live, it was too much at once, so the sport switcher went.",
  },
  {
    x: 22,
    y: 30,
    side: "left",
    title: "From signup, not forever",
    text: "Lifetime distance from years of imported runs felt fun, but nobody played with it. Now only new runs count.",
  },
  {
    x: 25,
    y: 68,
    side: "right",
    title: "Duels instead",
    text: "The leaderboard was fine. Challenging each other was what we kept coming back to.",
  },
];

const HEHK_CALLOUTS: Callout[] = [
  {
    x: 24,
    y: 13,
    side: "left",
    title: "The watch you have",
    text: "It started as Garmin only. People wanted their own devices, so Apple Health and Health Connect followed.",
  },
  {
    x: 40,
    y: 36,
    side: "right",
    title: "Duels up front",
    text: "The core of the app sits first on the home screen, with a Fair mode so friends at different levels can compete.",
  },
  {
    x: 20,
    y: 85,
    side: "left",
    title: "Weekly goals",
    text: "Three personal goals a week keep people engaged without having to duel all the time.",
  },
];

const STEPS = [
  { title: "FartKollen", text: "Play with the idea" },
  { title: "Market check", text: "Does this exist already?" },
  { title: "Web app", text: "New codebase, built to last" },
  { title: "iPhone & Android", text: "In the stores today" },
];

const HehkPage = () => {
  return (
    <>
      <Helmet>
        <title>hehk – From idea to production | Jakob Kitzing</title>
      </Helmet>

      <header className={styles.header}>
        <div className={styles.year} aria-hidden>
          2026
        </div>
        <div className={styles.titleBlock}>
          <h1>
            hehk
            <span>From a playful idea to an app in production</span>
          </h1>
        </div>
        <div className={styles.heroPhone}>
          <span className={styles.circle} aria-hidden />
          <CompareSlider
            topSrc={HomeScreen}
            topAlt="hehk home screen: level, duels and weekly goals"
          />
        </div>
      </header>

      <section className={styles.section}>
        <h2>In short</h2>
        <p className={styles.lead}>
          I built a running game by designing with AI in short loops with my
          friends, instead of long rounds of polished mockups. What began as a
          fun experiment, coding an idea together with Claude, turned into a
          real app once my friends started using it and showed me what actually
          mattered. Along the way I learned that the fastest route to a good
          product isn't a perfect design, but getting something in front of
          people early and listening closely.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Playing with an idea</h2>
        <p>
          FartKollen was never meant to be a product. It was a fun idea I
          wanted to try: what if my runs felt like a game? I explored it the
          way I'd explore a sketch, by building it together with Claude, and
          drew by hand whenever I wanted a detail to look or feel a certain
          way. Within days my friends and I were using it for real, and real
          use kept proving my assumptions wrong.
        </p>
        <AnnotatedPhone
          label="FartKollen"
          screen={<FartKollenScreen />}
          callouts={FARTKOLLEN_CALLOUTS}
        />
        <div className={styles.sketches}>
          <div className={styles.sketchSlot}>Sketch</div>
          <div className={styles.sketchSlot}>Sketch</div>
          <p className={styles.caption}>
            Placeholder: two of my early sketches next to each other, with one
            line on what I was after.
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <h2>From play to product</h2>
        <p>
          Before going further, I looked at where the idea would fit among
          existing running apps. Nothing quite like it existed. That's when
          play turned into intent: I started over in a new codebase, with a
          tech stack chosen for production.
        </p>
        <div className={styles.steps}>
          {STEPS.map((s, i) => (
            <div key={s.title} className={styles.step}>
              <span className={styles.stepDot} aria-hidden>
                {i + 1}
              </span>
              <strong>{s.title}</strong>
              <span>{s.text}</span>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2>Building the product</h2>
        <p>
          The loops didn't stop when the work got serious. People kept using
          it, first as a web app and then in the stores, and I kept changing
          it: decluttering screens until each had one job, and adding what
          people actually asked for.
        </p>
        <AnnotatedPhone
          label="hehk"
          screen={<img src={HomeScreen} alt="hehk home screen" />}
          callouts={HEHK_CALLOUTS}
        />
      </section>

      <section className={`${styles.section} ${styles.closing}`}>
        <h2>Where I think UX is heading</h2>
        <p>
          AI raises the floor on interfaces. Good-looking screens are no
          longer the hard part. What matters is knowing what to build: short
          feedback loops, staying close to the people you build for, and the
          judgment to choose between the many good options AI can produce.
        </p>
        <p>hehk is live on iPhone and Android, and I'm now working on scaling it.</p>
        <a
          className={styles.button}
          href="https://hehk.run"
          target="_blank"
          rel="noopener noreferrer"
        >
          Visit hehk.run
        </a>
      </section>

      <Footer />
    </>
  );
};

export default HehkPage;
