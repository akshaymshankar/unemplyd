# unemplyd. — website ("Shortest Path")

Static site. No build step needed to run: open `index.html` through any local server
(e.g. `npx serve .` or `python -m http.server`) — browsers block WebGL textures on `file://` in some cases.

## Structure
- `index.html` — all sections and copy containers
- `css/app.css` — design system + layout (brand red `#F20A14`)
- `js/content.js` — **edit copy here**: regions, journey commits, courses, labs, projects, `CTA_URL`
- `js/globe.js` — Three.js world: code-glyph globe, arcs, hub, 12-waypoint route, procedural jet
- `js/loader.js` — real Dijkstra loader + logo intro (unemployed → o/e drop → Gate O / Gate E)
- `js/main.js` — scroll choreography (GSAP ScrollTrigger) and interactions
- `js/film/` — **the intro film** ("Beyond the Horizon"), see below
- `js/landmask.js` — 1024×512 land bitmap from Natural Earth (world-atlas, public domain)
- `vendor/` — three.js 0.149.0 (MIT), GSAP 3.15 + ScrollTrigger, GLTFLoader r149 (loaded only when a model is set)
- `fonts/` — Inter Display, Geist, JetBrains Mono (SIL OFL)
- `brand/` — logo + app icon (SVG/PNG, light/dark)
- `sheet.html` — **flightplan.**, the A→Z placement sheet (own page, linked from the nav and the Learn section)
- `js/sheet-data.js` — **edit the sheet syllabus here**: legs, topics, items, study links, track/language tuning
- `js/sheet.js` + `css/sheet.css` — sheet rendering, filters and progress tracking (saved in localStorage)
- `build.py` + `dist/index.html` — single-file build with everything inlined

## Before launch
1. Set `CTA_URL` in `js/content.js` to the real apply/enrol link.
2. Replace sample course rows in `js/content.js`.
3. Add case files for PathFinder AI, SentryNode, DeployKit.
4. Optional: founder photos for the crew badges.

## Intro film: "Beyond the Horizon"
The page opens on a scroll-controlled 3D film above the hero. Scroll drives it, scrolling back reverses it.
Built so far: **Scene 01 Departure** (runway at blue hour) and **Scene 02 Take-off** (roll, V1, rotate,
lift-off, gear up, climb). A short bridge then climbs into the cloud deck and fades into the globe hero.

- `js/film/rig.js` — reusable choreography: `Track` (keyframed values), `Timeline` (scenes by scroll share),
  `ShotRig` (camera on a Catmull-Rom spline through keys in world space or in the aircraft's frame, with fov,
  roll, shake). Every later scene is just more keys.
- `js/film/film.js` — storyboard, aircraft kinematics, camera shots, titles/callouts, renderer and post
  (HDR, bloom, scroll-speed motion trails, grain, vignette, ACES). Add scenes 03–06 to `STORYBOARD` + `SHOTS`.
- `js/film/aircraft.js` — procedural UNEMPLYD airliner (livery, lights, spinning fans, retracting gear).
- `js/film/airport.js` — sky, fog, runway + markings, full airfield lighting, terminal, tower, mist, clouds.
- `js/film/assets.js` — drop-in slots for real assets (e.g. a Blender aircraft as GLB).

Skipped automatically with `prefers-reduced-motion`, without WebGL, or with `?nofilm` in the URL.

## Deploy
Vercel (unemplyd.vercel.app) serves the **`site/` folder**, a mirror of the root static site. A change only goes live once
it is copied into `site/`. `deploy/`, `dist/` and the Next.js `app/` are not served.

## flightplan. (the A→Z placement sheet)
`sheet.html` is a standalone page, a Striver-style checklist for placements:
**01 Aptitude & Logic → 02 Programming language (C / C++ / Python / Java) → 03 Core CS (CN, OS, DBMS, system design)
→ 04 Domain track (Embedded / IT / Cloud) → 05 AI, agents and shipping.**

- The language picker swaps the study links in leg 02 and hides rows that don't apply (pointers for Python, OOP for C).
- The track picker tunes the whole sheet: rows tagged `d: 'emb'` etc. only show for that track
  (Embedded adds an Embedded C chapter with const/volatile/bit manipulation, RTOS/interrupt rows in OS, and protocols).
- Progress, the revision list, open chapters, language, track and scroll position are saved to `localStorage`
  (`unemplyd.flightplan.v1`) on every change, so returning visitors pick up where they left off. The page shows when it
  last saved, warns in private windows where saving is blocked, syncs between open tabs, and asks the browser for
  persistent storage so it isn't evicted.
- `?lang=c&track=emb` in the URL preselects a language and track (handy for sharing).
- Links were checked on 13 Dec 2026; GeeksforGeeks moves articles now and then, so re-check dead links occasionally.
