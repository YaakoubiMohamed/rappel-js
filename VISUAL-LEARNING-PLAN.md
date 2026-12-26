# Plan: Behind-the-Scenes Visual Learning for Rappel JS

Status: **proposal — not yet approved, nothing implemented**

## 1. Summary

This is a static, no-build site (`index.html` + plain `.js` files, no `package.json`). Content lives as Markdown strings in `course-content.js`, rendered by `content-loader.js` + `marked` + `Prism`. There are 5 live topics: Variables/Control Flow, Strings, Arrays, Objects, Arrow Functions. Closures, async/event loop, and DOM events are **not yet taught** on the live site (only mentioned as "next steps" in `README.md`). The playground and exercises both run user code with raw `eval()` in the main page — no sandbox, no infinite-loop protection.

Recommendation: **GSAP** (free, CDN, scrubbable timelines) for animation, **hand-authored step data** (not a general interpreter) for the 5 existing topics, and **JS-Interpreter** (sandboxed, lazy-loaded) reserved for a future call-stack/async lesson. No build step is introduced. Pilot lesson: "Arrays in memory — why two variables can share one array."

## 2. Findings from the project

**Stack & structure** — Pure static HTML/CSS/JS, deployed via `vercel.json` / `netlify.toml` as static files, no `package.json` anywhere in the repo. External libs are loaded via CDN `<script>` tags in `index.html:309-315`: Font Awesome, Prism (core + `prism-javascript` only, no plugins), `marked`, Google Fonts. No framework, no bundler.

**How lessons are stored/rendered**:
- `generate-content.py` converts source Markdown files (`guide-*.md`, `object.md`) into `course-content.js`, a plain object `{ variables, strings, arrays, objects, arrow }` of raw Markdown strings (section keys confirmed at `course-content.js:3,2169,2717,3741,4597`).
- `content-loader.js` turns that Markdown into HTML with `marked` + Prism syntax highlighting, wraps it in `.article-content`, and appends "back to top / open playground" buttons (`content-loader.js:32-88`).
- `app.js`'s `loadSection()` (`app.js:1171`) injects that HTML into `#content`, then `addTryButtons()` (`app.js:1327`) scans every rendered `<pre><code>` block and attaches a "▶ Essayer" button that types the snippet into the playground editor and opens it.
- The playground (`index.html:245-284`) is a plain `<textarea>` with a hand-rolled syntax-highlight overlay (`app.js:562-783`, `highlightSyntax` / `updateHighlight`) — essentially a manual, partial reimplementation of what CodeMirror does out of the box.
- Exercises (`exercises.js`) are data objects per topic with `starterCode`, `solution`, and `tests: [{check: code => ..., message}]` — simple string/regex checks on the code text, not real output assertions (e.g. `exercises.js:28-31`).

**Topic list (what the site really teaches today)**:
1. Variables & control flow — types, `var/let/const`, if/else, loops (`course-content.js:3`)
2. Strings — search/extraction/transform methods, regex (`course-content.js:2169`)
3. Arrays — creation, push/pop/splice, map/filter/reduce, sorting algorithms (`course-content.js:2717`)
4. Objects — creation, `this`, destructuring, spread/`Object.assign`, JSON (`course-content.js:3741`)
5. Arrow functions — syntax, lexical `this`, one closure-in-a-loop gotcha (`course-content.js:4597`, ~lines 950-973), brief `async/await` *usage* in a couple of examples (no explanation of how it runs)

Closures-as-a-topic, Promises/event loop, DOM/events, call stack, and prototypes are **not on the live site** — `README.md:212-216` lists them explicitly as "next steps," and the richer versions of this content (prototypes, proxies, design patterns) only exist in the offline, Node-only companion file `object.js`, which is **not** loaded by `index.html` and never reached `course-content.js` (confirmed: `generate-content.py:10-16` only maps `object.md`, not `object.js`).

**What helps learning today**: the "Try it" button pattern (code → playground, one click) is a great existing hook to extend; the exercise test-check pattern is simple and reusable; theming is already CSS-variable based (`styles.css:1-19`, toggled via `data-theme="dark"`, `app.js:519`), so new UI can theme for free.

**What blocks it**: explanations are static prose only — no execution model shown. The playground has no step mode. There's no `prefers-reduced-motion` anywhere in `styles.css` (checked: 0 matches). Decorative effects exist (`ConfettiEffect`, `ParticleSystem`, `Transform3D` in `app.js:59-301`) but they're celebratory, not explanatory — nothing currently visualizes memory, the stack, or execution order.

**Technical limits**:
- *Safety*: both the playground (`app.js:818-820`) and exercises (`exercises.js:1668-1669`) call `eval(code)` directly in the main page context — full access to `window` / the app itself, and **no infinite-loop protection** (a `while(true){}` freezes the tab).
- *Performance/mobile*: no bundler means every new library must be a CDN `<script>` or small enough to inline; `styles.css` already has mobile breakpoints at 1024/768/480px, so new UI must follow that.
- *Accessibility*: no reduced-motion handling exists yet; it needs to be added, not merely preserved.
- *Dependency model*: anything added must work exactly like Prism/marked do today — a `<script src="https://cdn...">` tag — unless we deliberately decide to introduce a build step (see Decisions).

## 3. Tool comparison and recommendation

| Option | Best for | Cost/License | Size | Maintenance | Fit here |
|---|---|---|---|---|---|
| **GSAP** (incl. former paid plugins) | Scrubbable timelines: play/pause/seek/reverse/speed | 100% free since Webflow's 2025 acquisition, incl. commercial use ([source](https://www.cloudspress.com/gsap-is-free-for-commercial-use-with-one-important-license-exception/)) | Loads like Prism does, via CDN | Actively maintained by Webflow | **Best fit** — timeline `.seek()`/labels map directly to the required step/back/speed controls |
| Motion (Motion One, vanilla) | Lightest-weight DOM animation | MIT, free | ~3.8kB gzip core ([source](https://blog.logrocket.com/exploring-motion-one-framer-motion/)) | Active | Good, but weaker timeline-scrubbing/label API than GSAP |
| anime.js v4 | Timeline + SVG animation | MIT, free | ~17kB core + modules ([source](https://www.x-apps.dev/anime-js-what-it-is-version-4/)) | Active (v5 released Dec 2026) | Viable alternative; rejected only because GSAP's labeled timeline is a closer match |
| Plain CSS/SVG transitions | Very small, simple fades | Free | ~0kB | N/A | Fine for micro-interactions, not enough control for scrubbing named steps |
| **JS-Interpreter** (Neil Fraser) | True line-by-line execution of arbitrary learner code, sandboxed, natural pause/step/resume states | Apache 2.0, free ([source](https://github.com/NeilFraser/JS-Interpreter)) | Single JS file, moderate | Stable, low-churn | Good **only** for a future call-stack/closures/event-loop lesson; ES5 only, ~200x slower than native — overkill for today's 5 topics |
| Hand-rolled Acorn-based stepper | Same as above, more control | Acorn is MIT, free | Acorn ~100kB, plus your own stepper code | You own it | Rejected for now: reinvents what JS-Interpreter already solved |
| **Hand-authored step data (no library)** | Variables/arrays/objects/strings/arrow-functions — all data transformations, not arbitrary control flow | Free, zero dependency | ~0kB (just data) | You own it, but it's simple | **Recommended for Phase 1–3**: cheapest, safest |
| CodeMirror 6 | Editable code, mobile support | MIT, free | Core ~150kB uncompressed ([source](https://frontier.replit.com/codemirror/)) | Very active | Recommended **replacement** for the current hand-rolled textarea-overlay highlighter |
| Monaco Editor | IDE-grade editing | MIT, free | 2-4MB gzipped base, **not supported on mobile** ([source](https://agenthicks.com/research/codemirror-vs-monaco-editor-comparison)) | Very active | Rejected: this site is mobile-first; Monaco drops mobile support |
| Sandpack | Full in-browser bundler/sandbox for multi-file apps | Apache 2.0, free, **no longer actively developed** ([source](https://sandpack.codesandbox.io/docs/resources/faq)) | Larger (bundler + iframe runtime) | Stagnant | Rejected: site has single-file vanilla snippets, not multi-file apps |
| Remotion (generated video) | Polished narrated video explainers | Source-available; free for individuals/small teams, **company license at 4+ employees** ($25/mo+) ([source](https://www.fluos.io/blog/is-remotion-free)) | N/A (render-time) | Active | Rejected as default: needs a render pipeline this static site has none of; content needs interactivity, not narration |
| Motion Canvas (generated video) | Same, MIT/free regardless of company size | MIT, free ([source](https://www.fluos.io/blog/motion-canvas-vs-remotion)) | N/A | Active | Same rejection as Remotion |
| Embedded ready-made videos | One-time conceptual overview | Varies (YouTube ToS) | N/A | N/A | Keep as an outbound text link (like `README.md:191-206` already does), not an embed |

**Recommendation**: GSAP for all animation; hand-authored step data for Phase 1–3; JS-Interpreter held in reserve for a Phase 4 call-stack/event-loop lesson; CodeMirror 6 as a planned replacement for the current textarea editor; no generated-video tool as a default. Also add Prism's **line-highlight plugin** (same CDN family already loaded) for the "active line" requirement.

**References**: [JS-Interpreter](https://github.com/NeilFraser/JS-Interpreter) · [GSAP license](https://www.cloudspress.com/gsap-is-free-for-commercial-use-with-one-important-license-exception/) · [Motion One](https://blog.logrocket.com/exploring-motion-one-framer-motion/) · [anime.js v4](https://www.x-apps.dev/anime-js-what-it-is-version-4/) · [CodeMirror vs Monaco](https://agenthicks.com/research/codemirror-vs-monaco-editor-comparison) · [Loupe](https://github.com/latentflip/loupe) · [JS Visualizer 9000](https://www.jsv9000.app/) · [Python Tutor](https://pythontutor.com/) · [Sandpack FAQ](https://sandpack.codesandbox.io/docs/resources/faq) · [Remotion pricing](https://www.fluos.io/blog/is-remotion-free) · [Motion Canvas vs Remotion](https://www.fluos.io/blog/motion-canvas-vs-remotion)

## 4. Topic table

| Topic (where it lives today) | What confuses beginners | What to show behind the scenes | Format | Priority | Effort |
|---|---|---|---|---|---|
| Variables: primitive vs. reference (`course-content.js:3`, arrays/objects sections) | "Why did my other variable change too?" | Two variable names pointing to one shared box vs. two separate boxes | Interactive animation | High | S |
| Arrays: push/pop/splice/sort (`course-content.js:2717`) | Mutating methods vs. methods that return a new array | The array box growing/shrinking in place, item-by-item, current line lit up | Interactive animation | High | M |
| Arrays: map/filter/reduce chains (`course-content.js:2717`) | "What does each step actually produce?" | Each element flowing through the callback one at a time, building the new array/accumulator | Step-by-step visualizer | High | M |
| Objects: `this` vs. arrow function `this` (`course-content.js:3741`, `4597`) | Why an arrow method's `this` is "wrong" | Which object `this` is bound to at call time, shown as a pointer | Interactive animation | High | M |
| Objects: spread/`Object.assign` copy (`course-content.js:3741`) | Shallow copy still shares nested objects | Top-level boxes duplicated, nested object arrow still shared | Interactive animation | Medium | S |
| Strings: immutability (`course-content.js:2169`) | "Why doesn't `str.toUpperCase()` change `str`?" | Original box untouched, a brand-new box created and returned | Interactive animation | Medium | S |
| Loops (`for`, `while`) (`course-content.js:3`) | Losing track of when the condition is checked | Current line highlighted each iteration, a counter variable updating live | Step-by-step visualizer | Medium | S |
| Closures in loops (`course-content.js:4597` ~950-973, `test.js`) | Classic `var i` in `setTimeout` bug | Each function's "backpack" of remembered variables, `var` sharing one vs `let` getting one each | Interactive animation | Medium (hinted at, not fully taught) | M |
| Conditionals/type coercion (`course-content.js:3`) | `==` vs `===`, truthy/falsy | — | Text only (already clear) | Low | — |
| JSON `stringify`/`parse` (`course-content.js:3741`) | — | — | Text only | Low | — |
| **Not yet taught** — Call stack & function calls | How nested calls return in order | Stack frames pushed/popped | Step-by-step visualizer | Future (Phase 4) | L |
| **Not yet taught** — Async/await, Promises, event loop | Why `setTimeout(0)` runs after sync code | Call stack, Web APIs, microtask/task queues | Step-by-step visualizer | Future (Phase 4) | L |
| **Not yet taught** — DOM events/bubbling | How one click reaches multiple handlers | Event traveling down then up the DOM tree | Interactive animation | Future (Phase 4) | M |

## 5. Lesson experience design

**Reusable lesson template** (applies to every topic above):
1. One-sentence idea + real-life analogy (matches the site's existing voice, e.g. `course-content.js:13`)
2. Code block with the active line highlighted (Prism + `line-highlight` plugin)
3. A synced animation of what happens inside, built from authored step data
4. Controls: ⏮ ⏯ ⏭ + speed slider + reset, wired to one GSAP timeline with labels (`step-0`, `step-1`, ...)
5. The same code, editable, so the learner can change a value and re-run the visualization (recomputed from the same step-generating function, not a new engine)
6. "Predict the result" multiple-choice question, then a small exercise reusing the existing `exercises.js` `tests` format

Plain words, short sentences, mobile breakpoints matching `styles.css`, keyboard-operable controls (real `<button>`s, arrow-key stepping), and a `@media (prefers-reduced-motion: reduce)` rule that jumps straight to each step's end state instead of animating.

### Pilot lesson storyboard — "Arrays in memory: why two variables can share one array"

Code shown (6 lines, active line highlighted per step):
```js
let fruits = ["pomme", "banane"];
let panier = fruits;
panier.push("kiwi");
console.log(fruits);
fruits.pop();
console.log(panier.length);
```

| Step | Active line | What moves on screen | Explanation text |
|---|---|---|---|
| 1 | `let fruits = [...]` | A box labeled "Array" appears on the right (shared storage) with two slots: `pomme`, `banane`. A box labeled `fruits` appears on the left (variables area) with an arrow to the array box. | "JavaScript puts the array in shared storage and gives `fruits` an arrow pointing to it — not the values themselves." |
| 2 | `let panier = fruits;` | A second variable box `panier` appears on the left. Its arrow is drawn to the **same** array box (no new array box is created). | "`panier` doesn't get a copy of the array. It gets the same arrow. Now two names point to one array." |
| 3 | `panier.push("kiwi")` | A third slot slides into the array box from the right and turns green: `kiwi`. Both arrows (`fruits`, `panier`) briefly glow. | "`push` changes the array itself, in place. Since both names point to the same array, both see the new item." |
| 4 | `console.log(fruits)` | The `fruits` arrow pulses and travels to the array box; a console panel below shows `["pomme", "banane", "kiwi"]`. | "`fruits` was never reassigned — but it shows `kiwi` too, because it always pointed at the same array." |
| 5 | `fruits.pop()` | The last slot (`kiwi`) fades and slides out; the array box shrinks back to two slots. | "`pop` removes the last item from the one shared array — through either name, the result is the same." |
| 6 | `console.log(panier.length)` | The `panier` arrow pulses to the array box; console shows `2`. | "`panier` sees 2 items too — same array, same length." |
| Bonus (after Predict) | `let copie = [...fruits];` | A brand-new, separate array box appears with its own two slots; `copie`'s arrow points only to it. | "To get an independent copy, use `[...fruits]`. Now pushing to `copie` won't affect `fruits`." |

**Predict question** (after step 6, before the bonus): "If instead of `[...fruits]` we wrote `let copie = fruits;` and then did `copie.push("x")`, what would `fruits.length` be?" → options `2` / `3` / `error`, correct = `3`, with the bonus step shown as the explained follow-up either way.

**Exercise** (reusing the existing format from `exercises.js:27-31`): starter code with two arrays and a `let b = a` line; learner must fix it so modifying one doesn't affect the other, checked with a `tests` entry like `{check: code => code.includes('...')}`.

## 6. Architecture and roadmap

**Reusable pieces**:
- `lessons/<topic>-steps.js` (new) — one small data file per lesson: `{ id, code, steps: [{line, scene, narration}], predict, exercise }`. Loaded as a plain global, exactly like `course-content.js` is today — no new loading mechanism needed.
- `lesson-engine.js` (new) — a small `SceneRenderer` that turns `scene` ops (`create-box`, `point-arrow`, `push-slot`, `pop-slot`, `log-output`, `highlight-var`) into DOM/SVG elements driven by one GSAP timeline per lesson, with labels per step for ⏮/⏯/⏭/reset/speed.
- `lesson-engine.css` (new) — the box/arrow/console visuals, theme-aware via the existing CSS variables in `styles.css:1-19`.
- `content-loader.js` (change) — extend `addTryButtons()` (`app.js:1327`) to also add a "👁 Visualiser" button next to "▶ Essayer" on code blocks that have matching lesson data.
- `app.js` (change) — hook the "Visualiser" button to open a lesson panel.

Same `scene` op vocabulary is reused later for call-stack/event-loop lessons — only the *source* of the steps changes (hand-authored now, JS-Interpreter-traced later), the renderer doesn't.

**Running learner code safely**: keep `eval()` for Phase 1–3 (no change in risk profile — those lessons recompute steps from a pure function of the input, not from tracing raw code). For Phase 4 (call stack/event loop), move execution into a **Web Worker** running **JS-Interpreter** with a step budget (hard cap on steps per run) — sandboxes the code away from the page and fixes today's "`while(true)` freezes the tab" gap.

**Performance/lazy loading**: GSAP, `lesson-engine.js`, and each lesson's step data load only when a learner opens a "Visualiser" panel (dynamically injected `<script>`), so pages that are never visualized don't get heavier.

**Testing**: no test runner exists today (no `package.json`, no CI config). Plan proposes a manual QA checklist per lesson (steps play in order, reduced-motion jumps correctly, keyboard works, mobile layout holds) rather than inventing a new CI pipeline — flagged below if more rigor is wanted.

### Roadmap

**Phase 1 — Pilot**: build the Arrays reference-sharing lesson end-to-end (steps data, `lesson-engine.js` v0, GSAP wiring, Predict question, exercise reuse).
Effort: M. Risk: GSAP CDN + theme integration surprises.
Done when: the pilot plays, pauses, reverses, and works on mobile and with reduced motion.

**Phase 2 — Reusable system**: generalize the scene-op vocabulary from pilot-specific to general (box, arrow, slot, highlight, console); add the Prism line-highlight plugin; wire the "Visualiser" button into `content-loader.js` / `app.js`.
Effort: M. Risk: op vocabulary too narrow for later topics — mitigate by drafting the 2nd lesson (Objects `this`) alongside this phase.
Done when: two different topics reuse the same engine with no changes to `lesson-engine.js`.

**Phase 3 — Remaining lessons, by priority**: Variables reference semantics, Array map/filter/reduce, Objects `this`, Objects shallow-copy, Strings immutability, Loops stepping, Closures-in-loops.
Effort: L overall (S–M each). Risk: authoring time per lesson.
Done when: every "High"/"Medium" row in the topic table has a working lesson.

**Phase 4 — Extras**: progress-tracking tie-in (reuse `updateSectionProgress`, `app.js:1362`), call-stack/event-loop/DOM-events lessons via JS-Interpreter + Web Worker, optional linked overview videos.
Effort: L. Risk: genuinely new engineering (sandboxed stepping) — budget separately.
Done when: at least one Phase-4 lesson ships using the JS-Interpreter path through the same `SceneRenderer`.

## 7. Decisions needed

1. **Pilot topic** — confirm Arrays reference-sharing, or pick a different one from the table.
2. **No-build constraint** — keep everything CDN-script-based (default), or open to adding a minimal bundler/`package.json` later for CodeMirror 6 / JS-Interpreter as real npm deps?
3. **Playground safety upgrade** — move code execution into a Web Worker now (Phase 1/2), or defer until Phase 4 when it's actually needed for call-stack lessons?
4. **Editor replacement** — replace the current hand-rolled textarea+Prism-overlay editor with CodeMirror 6, and if so, in which phase?
5. **Scope of "adapt the list"** — confirm closures/async/DOM-events land in Phase 4 as new content, rather than being required for the initial rollout.
