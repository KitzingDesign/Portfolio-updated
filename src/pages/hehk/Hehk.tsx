import FartKollenDashboard from "@/assets/images/hehk/fartkollen-dashboard.png";
import FartKollenSketch from "@/assets/images/hehk/fartkollen-sketch.jpg";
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
import GoalsScreen from "@/assets/images/hehk/goals.png";
import BuildTogether from "@/assets/images/hehk/build-together.png";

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
              layout. It launched first as a web app, then on iPhone, with
              Android coming soon.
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
            sketchSrc={FartKollenSketch}
            sketchLabel="Pen sketch of the FartKollen dashboard: a profile with a level bar, a leaderboard with two tabs, and a map at the bottom"
            resultSrc={FartKollenDashboard}
            resultAlt="FartKollen dashboard: level, XP and a leaderboard"
            caption="My sketches were rough, but they said what I had a hard time putting into words. Claude turned this one into a working dashboard."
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
          <div className={styles.introRow}>
            <p>
              With hehk. the questions changed. It was no longer &ldquo;is this
              fun?&rdquo; but &ldquo;does this work for everyone?&rdquo;. I kept
              the same loop: sketch, build, and let friends try it on their own
              runs. Most of what changed started with something a user said, and
              the examples below show how.
            </p>
            <p className={styles.funFact}>
              <strong>Fun fact:</strong> the name hehk. comes from the Finnish
              word <em>hehku</em>, which means &ldquo;glow&rdquo;.
            </p>
          </div>

          <div className={styles.story}>
            <div className={styles.storyText}>
              <span className={styles.tag}>User feedback</span>
              <h3 className={styles.storyTitle}>Fair duels</h3>
              <figure className={styles.quote}>
                <blockquote>
                  &ldquo;We would never be able to have a duel. We already know
                  who will win.&rdquo;
                </blockquote>
                <figcaption>
                  Two friends, one who runs a lot and one who runs a normal
                  amount
                </figcaption>
              </figure>
              <p>
                Duels only work if both people have a chance to win. Comparing
                raw kilometres meant the stronger runner always won, so the duel
                was over before it started.
              </p>
              <p>
                The idea came from football. The European Golden Shoe
                doesn&apos;t count every goal the same: goals in some leagues
                are worth more than others. I applied the same thinking to
                running. Fair mode compares each run with your own last four
                weeks, so the points show effort, not distance. A beginner can
                beat a marathoner.
              </p>
            </div>
            <div className={styles.storyPhone}>
              <img
                src={DuelScreen}
                alt="A 7-day distance duel in hehk."
                loading="lazy"
              />
            </div>
          </div>

          <div className={`${styles.story} ${styles.storyFlip}`}>
            <div className={styles.storyText}>
              <span className={styles.tag}>User feedback</span>
              <h3 className={styles.storyTitle}>Weekly goals</h3>
              <figure className={styles.quote}>
                <blockquote>
                  &ldquo;But if I don&apos;t use the duel function for a while,
                  why would I go to the app?&rdquo;
                </blockquote>
                <figcaption>A friend</figcaption>
              </figure>
              <p>
                Duels are the core, but nobody duels every week. Three personal
                goals each week give people a reason to come back, with or
                without a challenger.
              </p>
            </div>
            <div className={styles.storyPhone}>
              <img
                src={GoalsScreen}
                alt="hehk. weekly goals: three personal goals for the week"
                loading="lazy"
              />
            </div>
          </div>

          <h3 className={styles.alsoTitle}>Also shaped by feedback</h3>
          <dl className={`${styles.turns} ${styles.turnsLight}`}>
            <div>
              <dt>The watch you have</dt>
              <dd>
                It started with Garmin only. Apple Health and Health Connect
                followed, so friends could join with the device they already
                wear.
              </dd>
            </div>
            <div>
              <dt>Less, but clearer</dt>
              <dd>
                Screen by screen, I removed and restructured until every view
                had one job.
              </dd>
            </div>
          </dl>
        </div>
        <div className={styles.proof}>
          <p className={styles.proofLine}>
            Live on iPhone and soon on Android.
          </p>
          <p className={styles.proofSub}>
            Most users are still friends and friends of friends, but people have
            started finding it on their own.
          </p>
          <p className={styles.proofMore}>Want to know more about the app?</p>
          <a
            className={styles.liveLink}
            href="https://hehk.run"
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit hehk.run <span aria-hidden>↗</span>
          </a>
        </div>
      </section>

      <section className={styles.closing}>
        <div className={`${styles.column} ${styles.closingRow}`}>
          <div>
            <h2 className={styles.heading}>
              Where I think UX is{" "}
              <span className={styles.accentDark}>heading</span>
            </h2>
            <p>
              AI has made it fast to build something people can actually use.
              For me, that didn&apos;t make design matter less. It moved the
              work earlier and closer to the people using it, so the
              interactions get shaped together with them, not just for them.
            </p>
            <p>
              No mockup would have told me &ldquo;we already know who will
              win&rdquo;. It took a real duel between two real friends. I think
              UX is heading towards exactly that: less time polishing screens
              nobody has tried, more time learning from people who use the real
              thing, in short loops.
            </p>
          </div>
          <img
            className={styles.closingArt}
            src={BuildTogether}
            alt="Two people building something together out of blocks"
            loading="lazy"
          />
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HehkPage;
