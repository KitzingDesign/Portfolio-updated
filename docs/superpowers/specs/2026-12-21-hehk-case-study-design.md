# hehk case study page: design

Date: 2026-12-21
Branch: `claude/hehk-case-study`
Current draft: `/hehk` on that branch (commit `f2c72ea`)

## Intent

A new case study in the portfolio for **hehk**, the running game Jakob
designed and shipped (iPhone and Android, hehk.run). It is for design leads
and recruiters skimming the portfolio.

The page is mainly about **how Jakob works**, not about the app:

1. **Main message:** a new way of doing UX with AI. Claude shapes ideas and
   builds prototypes fast, Jakob's own rough sketches decide the details, and
   short feedback loops with real users decide what stays. FartKollen, the
   proof of concept, became hehk.
2. **Second message:** he can take an idea all the way to production. That is
   shown by linking to hehk.run, not described in detail.
3. **Closing thought:** where he thinks UX is heading. When interfaces are
   cheap to make, what matters is knowing what to build, short loops and
   closeness to users. It is phrased as his view, not as a claim that design
   craft doesn't matter.

## Goals

- A visitor understands the way of working within one screen of scrolling,
  through the process loop.
- The play-to-product story is clear: FartKollen was a playful experiment,
  hehk is the deliberate product, and the market check is the turning point.
- Real feedback loops appear in **both** parts. Real use changed the app in
  FartKollen and kept changing it in hehk.
- It feels like hehk (the hehk.run look) and still sits inside the portfolio
  (same nav, footer and content width).

## Non-goals

- Explaining hehk's features or the tech stack in detail. hehk.run covers
  that.
- Changing hehk.run or the hehk app.
- Restyling other portfolio pages, beyond the two small shared changes under
  "Shared changes".

## Anti-goals (a failure even if it works)

- **Reads as AI-generated.** Avoid all-caps labels, "A · B" strings with
  middle dots, 01/02/03 numbering on things that aren't a sequence,
  cream/grid-paper backgrounds, rows of identical cards, tilted decorative
  cards, and gradient washes used as decoration.
- **Too much text.** Every section should be skimmable in seconds.
- **Undercuts design craft.** The closing must not read as "design matters
  less now".
- **Made-up facts.** No invented numbers, quotes or sources.

## Approaches considered

**Layout**
- A. Same structure as the Ericsson page (interactive header, then
  alternating text and image). Fastest, but reads like a brochure for a
  story this personal.
- B. A long-form article (narrow column, section list down the side). Great
  for reading, but visually quiet.
- C. **Chosen:** short sections with full-width visual moments (the hero
  phone, the loop, sketch pairs). The story stays readable and the visuals
  still land.

**Look** (tried in three drafts)
- Draft 1: the full hehk.run look. Jakob preferred this one, but it had too
  much text and several AI-template habits.
- Draft 2: the portfolio's own look (grey vertical year, Calmifly-style
  annotated phones). Rejected as not his favourite.
- **Chosen (draft 3):** the hehk.run look with the template habits removed
  and the text cut hard. The mood follows the story: a cobalt hero, a white
  process section, a quiet light-grey Part 1 (play), a cobalt Part 2
  (product), and a plain white closing.

## The page, top to bottom

All content sits in the portfolio's standard width: **80% of the viewport,
or 90% below 992px**. That matches the nav and the Ericsson page, so every
heading starts on the logo's left edge. Paragraphs are capped at 60
characters per line.

1. **Hero** (cobalt gradient with soft coral glows)
   - Headline: "From a *playful* idea to an app in production", with
     "playful" in hehk's light coral.
   - One sentence of summary.
   - A pill link: "hehk.run ↗" (opens in a new tab). This is the page's only
     link to the app.
   - On the right: **the compare phone.** hehk's home screen sits on top.
     Dragging the vertical handle uncovers FartKollen underneath, on the
     left. The handle starts about 10% in, so a strip of FartKollen hints
     that it can be dragged. Labels below: "FartKollen, July" and "hehk,
     today". Hint: "Drag to see where it started". It works by mouse, touch
     and arrow keys (role slider, labelled).
2. **How I worked** (white)
   - Heading "How I *worked*" and two sentences.
   - **The process loop:** five stations clockwise around a circle, with
     arrows: Sketch (by hand, the details I care about) → AI prototype
     (working in hours) → Real use (friends, on their own runs) → What I saw
     (where it fell flat) → Change (cut, adjust, go again). "and again" sits
     in the centre. No entry arrow.
3. **It started as play** (light grey, #f7f8fa)
   - One or two sentences on FartKollen.
   - Three turning points as a plain list (title, then one line):
     running only, counting from signup, duels first.
   - One sketch pair: a sketch next to the FartKollen screen it became, with
     a one-line caption.
4. **Then it had to work** (cobalt)
   - One or two sentences: the market check found nothing like it, so he
     started over with a production stack.
   - The real sequence as pills: FartKollen → Market check → Web app →
     iPhone & Android.
   - Four turning points as a plain list: Fair duels, weekly goals, any
     watch, less on screen.
   - One sketch pair: the duel screen sketch next to the real duel screen.
   - Proof line: "Live on iPhone and Android. Now scaling."
5. **Where I think UX is heading** (white)
   - Same heading style as the rest of the page. Two short, plain
     paragraphs. No link, no footnotes.
6. The portfolio's standard **footer**.

## Visual system

- **Type:** Bricolage Grotesque 800 for headlines, Manrope for body
  (hehk's fonts, loaded with `@fontsource-variable`). One coral accent word
  per section heading is kept, because it is hehk's real brand device.
- **Colour:** cobalt gradient (as on hehk.run), coral #ffc2b8 on cobalt and
  #a8321f on light, ink #0e1630, muted #545f7d.
- **Phones:** a dark frame (#0b1024) with a Dynamic Island, real app
  screenshots at 1320×2868.
- **Motion:** only the hero phone rising in on load, plus the drag
  interaction. Nothing animates on scroll.

## Shared changes (outside the page)

- **Nav:** a white variant on pages with a dark header (`DARK_HEADER_PATHS`
  in `NavBar.tsx`, currently `/hehk`). It switches back to normal once
  scrolled or when the mobile menu opens.
- **Cookbook popup:** hidden on `/hehk`, because it covers the hero phone.
- **Home page:** a new HEHK slide, see "Calls to check".

## Content Jakob provides

| What | Where | State |
|---|---|---|
| Final copy, in his voice | every section | draft wording in place |
| Sketches: one early FartKollen sketch, one duel screen sketch | sketch pairs | dashed placeholders; caption "redrawn from the original" on redrawn ones |
| FartKollen screenshots: the dashboard with the sport switcher and lifetime distance | compare phone, sketch pair 1 | hand-built imitation (`FartKollenScreen`) |
| One honest line on the market check | Part 2 | draft sentence |

FartKollen screenshots: this session's network can't reach the Vercel site,
and the live app needs a Strava login and shows friends' real data. Either
Jakob sends screenshots with personal data hidden, or the builder runs
FartKollen locally with made-up data.

## Builder's calls (marked as such)

- **Loop on phones:** below about 600px the SVG text gets too small. Replace
  it there with a vertical list of the same five steps with a "repeat" marker
  at the end. The loop stays on larger screens.
- **Images:** keep the PNG screenshots. The existing image optimizer in
  `vite.config.ts` compresses them at build time.
- **Reduced motion:** with `prefers-reduced-motion`, turn off the hero
  phone's rise animation.
- **Code structure:** keep `src/pages/hehk/` with `Hehk.tsx`, its SCSS
  module and `components/` (CompareSlider, ProcessLoop, SketchPair,
  FartKollenScreen until it's replaced), following the other pages'
  structure.

## Calls to check

These are my calls; Jakob should confirm or change them.

1. **Home page position:** the HEHK slide goes first, straight after the
   intro and above Ericsson, since it is the newest and strongest project.
   It uses the portfolio's existing slide pattern (title, two lines, "Read
   more" to `/hehk`), with the hehk home screen in a phone frame as the
   image.
2. **Page title (browser tab):** "hehk – From idea to production | Jakob
   Kitzing".
3. **Year:** "2026" wherever a year appears.

## Done when

- `/hehk` matches this document, with real copy, sketches and FartKollen
  screenshots in place.
- HEHK is on the home page and links to `/hehk`.
- It builds (`tsc -b`, `vite build`) and lints cleanly.
- It's checked at 1440, 1100 and 390 wide: headings on the logo line, no
  overlaps, the slider works by drag and keys, and the loop is readable on
  phones.
