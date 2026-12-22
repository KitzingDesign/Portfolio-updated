import FartKollenDashboard from "@/assets/images/hehk/fartkollen-dashboard.png";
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
    text: "Friends asked for cycling and other sports, so I added them. In use, it was too much at once and nothing stood out. I went back to running only.",
  },
  {
    title: "From today, not forever",
    text: "Importing everyone's full running history seemed fun. In practice, lifetime numbers didn't matter. Now only runs after signup count, so everyone starts the game together.",
  },
  {
    title: "The duel is the game",
    text: "I thought XP, levels and the map were the heart of the app. What we kept coming back to was challenging each other, so duels moved front and centre on the home screen.",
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
        <title>hehk. – From idea to production | Jakob Kitzing</title>
      </Helmet>

      <header className={`${styles.cobalt} ${styles.hero}`}>
        <div className={styles.heroInner}>
          <div className={styles.heroText}>
            <h1 className={styles.display}>
              When every run is a{" "}
              <span className={styles.accentLight}>design review</span>
            </h1>
            <p className={styles.summary}>
              Running is more fun with friends, but finding the time to run
              together is hard. hehk. fixes that with duels, so we can run
              together even when we&apos;re apart. The app was built in short
              rounds: first sketches, then interactive prototypes made with AI.
              Real users (aka my friends) tried them on their own runs, and
              their feedback shaped the next round.
            </p>
            <a
              className={styles.liveLink}
              href="https://hehk.run"
              target="_blank"
              rel="noopener noreferrer"
            >
              hehk.run <span aria-hidden>↗</span>
            </a>
          </div>
          <div className={styles.heroPhone}>
            <CompareSlider
              topSrc={HomeScreen}
              topAlt="hehk. home screen: level, duels and weekly goals"
            />
          </div>
        </div>
      </header>

      <section className={styles.process}>
        <div className={styles.column}>
          <h2 className={styles.heading}>
            How I <span className={styles.accentDark}>worked</span>
          </h2>
          <div className={styles.twoCol}>
            <p>
              The work happened in two loops. FartKollen was about finding the
              idea. I brainstormed with AI, built a first prototype in days
              rather than weeks, and tried it with close friends. Their feedback
              showed what to cut and change: keeping it to running only,
              counting only runs completed after signing up, making duels the
              heart of the app and reworking parts of the UI, among other
              things.
            </p>
            <p>
              A market check showed nothing quite like it existed, so I started
              over in a new repo with a production tech stack. hehk. was about
              shaping the product. That loop brought new insights, which led to
              fair duels, weekly goals, support for more watches and a cleaner
              layout. It launched first as a web app, then on iPhone and
              Android.
            </p>
          </div>
        </div>
        <ProcessLoop />
      </section>

      <section className={styles.muted} id="part-1">
        <div className={styles.column}>
          <h2 className={styles.heading}>
            A side project that <span className={styles.accentDark}>stuck</span>
          </h2>
          <p>
            FartKollen started as a side project: a way to play around with what
            AI-driven development could do, and to try an idea I&apos;d been
            thinking about for a while. When my friends and I started using it
            for real, I realized it was quite engaging, and the feedback kept
            coming. I built, tested and rebuilt, over and over, until it felt
            fun enough to keep working on. Here are a few of the things that
            changed along the way.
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
            resultSrc={FartKollenDashboard}
            resultAlt="FartKollen dashboard: level, XP and a leaderboard"
            caption="I sketched how I wanted the dashboard to feel, then built it with Claude in an afternoon."
          />
          <p className={styles.asideLight}>
            <strong>Fair warning:</strong> the design was rough, to put it
            kindly. It was built in a day or two to test the idea, not to look
            good.
          </p>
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
          <p className={styles.funFact}>
            <strong>Fun fact:</strong> the name hehk. comes from the Finnish
            word <em>hehku</em>, which means &ldquo;glow&rdquo;.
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
            resultAlt="A 7-day distance duel in hehk."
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
