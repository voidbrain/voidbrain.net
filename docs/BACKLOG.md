# voidbrain.net backlog

Current work ledger, reviewed 14 December 2026 against main `2760978`: #1–#11, #14 and #17–#19 merged, each with green CI; full audit in #20; #12, #13, #15 and #16 open. [Rules](BACKLOG-RULES.md) · [Archive](archive/README.md) · [Reading the records](#how-to-use-this-file).

## Work items

Bugs (B-) and features (F-) in one list, in ID order; priority is in each record.

### B-001

**A HUD drag after a scroll can switch the poster on touch screens**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🟡 | 🔶 P2 | Implemented | 🟢 Small |

🧑 **→ Human action required: Procedure**<br />On a phone, scroll the poster, then drag the cube sideways: the poster must stay ([Run it](../README.md#run-it), or the live site after deploy).

| | |
|---|---|
| **Issue** | The stage keeps its swipe start after a `pointercancel` (a touch the browser took for a scroll). A HUD piece stops its own `pointerdown` but not its `pointerup`, which completes the stale swipe and switches the poster. |
| **Reproduce** | In `app.spec.ts`: touch `pointerdown` on `.sheet`, `pointercancel`, then on `vb-wire-cube` a `pointerdown` at x 200 and `pointerup` at x 120: the poster goes from Work to Play. On a phone: scroll the poster, then drag a HUD piece sideways. |
| **Check** | A committed shell test that fails before the fix passes after it; a swipe still switches; a HUD drag never does; on a real phone, scrolling then dragging the cube keeps the poster. |

<details>
<summary>Next action, estimates and PR history</summary>

**Next action / closure evidence:** fixed in [#21](https://github.com/voidbrain/voidbrain.net/pull/21): the stage drops its swipe on `pointercancel` and completes one only for the pointer that started it; the failing test was committed first (`37c4b47`). Next: the real-phone check. Before: found by the [full audit of 2026-12-14](audits/2026-12-14-full.md) (A-1), confirmed with a throwaway jsdom test (not committed). Fix: reset `swipeStart` on `pointercancel` and complete a swipe only for the pointer that started it. Not yet seen on a device.

**Estimates:** Small remaining effort, under an hour with the test. Estimated 2026-12-14; not acceptance evidence.

| Field | Value |
|---|---|
| PR / evidence | [#20](https://github.com/voidbrain/voidbrain.net/pull/20) (audit); [#21](https://github.com/voidbrain/voidbrain.net/pull/21) (fix); Test: `app.spec.ts` "never completes a cancelled swipe with a HUD drag (B-001)", failing before the fix |
| Opened | 2026-12-14 |
| Verification | Unit · 2026-12-14 · failed before the fix, passes after (41 tests); Real-device · Pending |
| Reviewed | 2026-12-14 |

</details>

---

### F-002

**Old URLs and legacy folders keep working**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🟡 | 🔺 P1 | Implemented | 🟢 Small |

🧑 **→ Human action required: Procedure**<br />When the site is deployed (F-007), follow the [deploy steps](DESIGN.md#deploy-steps) and check their four URLs on voidbrain.net.

| | |
|---|---|
| **Issue** | The new single page is deployed into the same Apache docroot as the old PHP site: old page URLs must redirect home (search engines), the old site must stay reachable under `/old/`, and every folder the old rules excluded must keep being served as it is. |
| **Reproduce** | `npm run build && npm run test:legacy` (local Apache); on the live site, the [deploy steps](DESIGN.md#deploy-steps), step 3. |
| **Check** | Old page URLs (`/about/work`, `/labs/x`, `/contacts`, `/?url=about`, `/index.php`, any case or trailing slash) answer 301 to `/`; `/old/…` serves the old site, not indexed; every legacy folder and verification file answers as before; dotfiles are refused everywhere; `/` serves the new page; `/api/…` and `/old/api/…` are 410; a missing file gets the new 404; no `public/` entry shares a legacy name. |

<details>
<summary>Next action, estimates and PR history</summary>

**Next action / closure evidence:** owner decision 2026-11-24: all old pages redirect home, the old site moves to `/old/`, excluded folders stay reachable. Built: `public/.htaccess`, `public/old/.htaccess`, `robots.txt` (`Disallow: /old/`), `sitemap.xml`, `404.html`, and `tools/test-legacy-paths.mjs` (`npm run test:legacy`, also a CI step). The planned client-side path map was dropped: with every old page going home, the server does all of it. Verified when CI runs the Apache test (F-007) and the owner's live check after deploy passes.

**Estimates:** Small remaining effort: the deploy itself and the live check. Reassessed 2026-11-24 after implementation; not acceptance evidence.

| Field | Value |
|---|---|
| PR / evidence | [#1](https://github.com/voidbrain/voidbrain.net/pull/1); mutation check: a broken redirect rule fails 11 of the Apache cases; Review: fresh-context agent (Opus), 2026-11-24, 10 findings; fixed in [#1](https://github.com/voidbrain/voidbrain.net/pull/1): dotfiles in legacy folders, `/old/api`, cache scope; directory listing left to the live check (F-007) |
| Opened | 2026-11-24 |
| Verification | Apache · 2026-11-24 · 122 requests passed on macOS httpd 2.4.67 and in CI (Ubuntu apache2) on #1; CI · 2026-12-14 · Apache test green on every merged PR since #1; Human (live) · Pending |
| Reviewed | 2026-12-14 |

</details>

---

### F-003

**Three-state page: work, play, sleep**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🟡 | 🔺 P1 | Implemented | 🟢 Small |

🧑 **→ Human action required: Procedure**<br />Start the page as [Run it](../README.md#run-it) says and judge the three posters and their text.

| | |
|---|---|
| **Issue** | The page was the Angular welcome screen; it should show three full-screen poster states the visitor can switch between. |
| **Reproduce** | [Run it](../README.md#run-it), then open `http://localhost:4200/`, `/#work`, `/#play`, `/#sleep`; switch with the top buttons, the arrow keys, the ← → buttons and a swipe on a phone; repeat with reduced motion on. |
| **Check** | Each hash opens its state; switching updates the hash and the back button returns; keyboard, pointer and swipe all switch; with reduced motion the switch is a cut; the welcome screen is gone; unit tests cover the state model; no horizontal scroll from 360 px; the owner accepts the text and palettes. |

<details>
<summary>Next action, estimates and PR history</summary>

**Next action / closure evidence:** owner left the palettes to the agent and asked for text from the website and CV, with lorem/logs as filler (2026-11-24). Built: work = acid green (career, stack), play = orange (FPV, maker, projects), sleep = paper white (quote, links, the old site; green accents since #2); text in `src/app/core/content.ts` without contact or personal details (a spec checks). First owner review (2026-11-24): real data out (fuzzy career, no employer, client or town names), three display faces and more different posters, locandina style (dense, overlapping, vertical type), a white marks layer on top (green on the white poster), the figure smaller and in a different place per state. Done in #2 (independent review: fresh-context agent (Opus), 2026-11-24, 8 low/medium findings, all fixed in #2: marks over text, touch scrolling on HUD pieces, cube tap after drag, Life seed/unfreeze, side-sheet focus, focus over the figure, location hint, stale docs): portrait sheets with the neighbours at the sides, one grid per state, Anton / Rubik Glitch / Major Mono Display. Second owner review (2026-11-24), done in #3: slide between states, no page scrollbar (the poster scales to the screen), side strips with arrows and names, a bigger 遊び with noise, FUTURE IS NOW as extruded 80s type that glitches, work in Black Ops One with WEB · MOBILE · AI · INDUSTRIAL SOFTWARE. Sleep keeps its #2 look (owner: only work and play were to change; its sizes are pinned back). Review of #3: fresh-context agent (Opus), 2026-11-24, 8 findings, fixed in #3: text too small and content unreachable on short wide windows (rem floor, sheet scrolls inside, 560 px threshold), manga shader colour space and pixel ratio, slide under the side strip, doc comment, reduced-motion leftovers, stale docs, outline on edge-less parts. Third owner review (2026-11-24), done in #4: FUTURE IS NOW back in the play face, just glitching (Audiowide removed); the manga figure test without its glitch; a second figure test. Fourth owner review (2026-11-24), done in #5: the foot line glitch removed (disturbing) and the line is now FLY CRASH REPEAT; the sleep side strip shows its ZZZ symbols again, as in #2. Fifth owner review (2026-11-24), done in #6: one colour per word in the foot lines, work's line WEB · APP · AI · IOT (and the kicker), the swipe hint only on touch screens (swipe itself verified working). Sixth owner review (2026-11-24), done in #7: Ultimate Frisbee moved from play to sleep, cryptic invented neural/AI projects in play, muted foot-line colours, "Today:" dropped, LinkedIn instead of Stack Overflow in work, the sleep message linked to e-mail, the old-site block replaced by a REM log (the old site stays in the links). Then (#8): work's third paragraph ends "I take on complex projects, and I like challenges: the harder, the better." #9: play's sky line closes "…pointed at it, waiting for the stars.", #10: "…staring at the stars." (owner) Next: the owner's seventh look. The earlier text (employer, client and town names, dates) was removed from the published history too, with the owner's approval (2026-11-24): the commits after `main` on both PR branches were rewritten with `git filter-repo --replace-text` and force-pushed; `main` and `gh-pages` never had it. The owner keeps the Instagram link; work links GitHub and LinkedIn since #7.

**Estimates:** Small remaining effort: text and layout corrections after the owner's review. Reassessed 2026-11-24 after implementation; not acceptance evidence.

| Field | Value |
|---|---|
| PR / evidence | [#1](https://github.com/voidbrain/voidbrain.net/pull/1); Review: fresh-context agent (Opus), 2026-11-24; fixed in #1: skip link reset the poster, focus lost on switch (failing tests first confirmed); [#2](https://github.com/voidbrain/voidbrain.net/pull/2) to [#10](https://github.com/voidbrain/voidbrain.net/pull/10): owner review changes |
| Opened | 2026-11-24 |
| Verification | Unit · 2026-11-24 · 30 tests passed (state model, shell across hash, buttons, keys, skip link, focus); Browser · 2026-11-24 · agent check in Chrome 1440 × 900 and iPhone 13 emulation: render, no overflow, click, arrow, back button, reduced motion; Browser · 2026-11-24 · #2 layouts in Chrome 1440 × 900 (each sheet fits: 757–772 px of 900) and iPhone 13 (no horizontal scroll), no console errors; CI · 2026-11-24 · green on #2–#10; Human · Pending |
| Reviewed | 2026-12-14 |

</details>

---

### F-004

**3D self-model, one pose per state**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🔴 | 🔶 P2 | Open | 🟡 Medium |

🧑 **→ Human action required: Procedure**<br />Make and hand over the model, following [self-model asset](DESIGN.md#self-model-asset).

| | |
|---|---|
| **Issue** | Each poster's central figure should be a 3D model of Daniele, posed for work, play (with FPV goggles) and sleep; a procedural placeholder stands in until the real model exists. |
| **Reproduce** | [Self-model asset](DESIGN.md#self-model-asset) for making the model; then [Run it](../README.md#run-it) and switch states. |
| **Check** | The model loads lazily after first paint; each state shows its pose and switching blends between them; the head follows the pointer (not in sleep); the render loop pauses when the tab is hidden or off-screen; without WebGL a silhouette shows; models total under 3 MB; the page stays smooth on a mid-range phone. |

<details>
<summary>Next action, estimates and PR history</summary>

**Next action / closure evidence:** owner on the scan test (2026-11-24): "not what I wanted"; removed in #5 with its model file, credit and Apache checks; `?figure=manga` stays as test 1. Next: ask the owner which direction to try (a drawn 2D manga figure, or their own scan inked). Before: owner on the manga test: "not at all"; asked for two tests (#4): 1. `?figure=manga` as before but without the glitch; 2. `?figure=human`, closer to the references (human, manga, monochrome, rugged): a real head scan (Lee Perry-Smith, CC BY 3.0, three.js examples) inked in black and paper white with a hard side light and rough hatching, props aligned to its eyes. Review of #4: fresh-context agent (Opus), 2026-11-24, 6 low/medium findings, fixed in #4: a late scan load after teardown, the credit (full CC BY wording, a link, outside `role=img`, minimum text size), shader hash precision, a `.glb` request in `test:legacy` and its MIME type, the loaded geometry disposed. Building the figure from the reference posters was declined: they are a licensed stock image. Earlier: style test 2026-11-24 (#3, owner asked for the rugged manga / cyberpunk / glitch look of the references, as a test only): `?figure=manga` draws the placeholder with a halftone and hatching shader, an ink outline and a CSS glitch; the default figure is unchanged. Placeholder built 2026-11-24 in `src/app/figure/self-model.ts` (three.js r187, lazy chunk 549 kB, 115 kB transferred): faceted head, neck, shoulders, glasses (work), FPV goggles with antenna (play), sleep mask (sleep); poses and blending in `src/app/core/pose.ts` with specs. When the `.glb` arrives: load it with `GLTFLoader` + Draco, map its poses or props onto `POSES`, keep the placeholder as the no-model fallback, and check on a real phone.

**Estimates:** Medium remaining effort, about 2–3 agent hours for loading and posing the real model, after the owner's capture and cleanup. Reassessed 2026-11-24 after the placeholder; not acceptance evidence.

| Field | Value |
|---|---|
| PR / evidence | [#1](https://github.com/voidbrain/voidbrain.net/pull/1) (placeholder); [#3](https://github.com/voidbrain/voidbrain.net/pull/3), [#4](https://github.com/voidbrain/voidbrain.net/pull/4): style tests; [#5](https://github.com/voidbrain/voidbrain.net/pull/5): scan test removed |
| Opened | 2026-11-24 |
| Verification | Browser · 2026-11-24 · placeholder renders in Chrome (SwiftShader) desktop and iPhone 13 emulation, no console errors; Real-device · Pending; CI · 2026-11-24 · green on #3–#5 |
| Reviewed | 2026-12-14 |

</details>

---

### F-005

**Interactive HUD components and charts**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🟡 | 🔶 P2 | Implemented | 🟢 Small |

🧑 **→ Human action required: Procedure**<br />Part of the F-003 review: [Run it](../README.md#run-it), then hover, drag and Tab through the HUD pieces.

| | |
|---|---|
| **Issue** | The posters' furniture (height maps, wire cubes, wireframe spheres, charts, QR code, terminal, glyphs, hazard stripes) must be animated, interactive components, not pictures; their values are generated, with no real data (owner decision 2026-11-24). |
| **Reproduce** | [Run it](../README.md#run-it), in each state hover, focus (Tab) and drag every HUD piece; repeat with reduced motion on. |
| **Check** | Every piece animates and reacts to pointer and keyboard, as a focusable group whose accessible name marks it decorative; no label presents a generated number as a real statistic; nothing is fetched; generators have specs; nothing blocks the first paint; reduced motion shows a still frame. |

<details>
<summary>Next action, estimates and PR history</summary>

**Next action / closure evidence:** built 2026-11-24: signal chart, wire sphere, glyph matrix, terminal log, fake QR, calendar strip (`src/app/hud/`), one shared clock, generators in `src/app/core/hud.ts` with specs. Written new rather than ported: the earlier attempt's components were Angular 21 canvas code without keyboard support. First owner review (2026-11-24): drop the calendar, keep the height map and the 3D cube of the reference, a Game of Life in the orange poster. Done in #2: calendar strip removed; wire cube, height map, Game of Life and radar added, generators with specs. Owner, after the merge (2026-11-24): the globe was in two posters, the play one gets something new; the terrain should be topographic, seen from above, alive. Done in #11: an FPV artificial horizon replaces play's globe (sleep keeps its moon), and the height map became a breathing topographic map (`topoContours`, `attitude` generators with specs). Next: the owner's look.

**Estimates:** Small remaining effort: adjustments after the owner's review. Reassessed 2026-11-24 after implementation; not acceptance evidence.

| Field | Value |
|---|---|
| PR / evidence | [#11](https://github.com/voidbrain/voidbrain.net/pull/11): topo map, artificial horizon; [#2](https://github.com/voidbrain/voidbrain.net/pull/2): new pieces; [#1](https://github.com/voidbrain/voidbrain.net/pull/1); Review: fresh-context agent (Opus), 2026-11-24; fixed in #1: focusable `role="img"` with keys → labelled group, chart `pointercancel`, frozen clock schedules no frames, WebGL context loss |
| Opened | 2026-11-24 |
| Verification | Unit · 2026-11-24 · generator and clock specs and the decorative-group test passed; Unit · 2026-11-24 · #2: Life (B3/S23, wrap), terrain, cube and radar generator specs, 36 tests passed; Browser · 2026-11-24 · agent check: chart moves, and stops with reduced motion; CI · 2026-11-24 · green on #2 and #11; Human · Pending |
| Reviewed | 2026-12-14 |

</details>

---

### F-006

**Design tokens and fonts for the three posters**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🟡 | 🔶 P2 | Implemented | 🟢 Small |

🧑 **→ Human action required: Procedure**<br />Part of the F-003 review: [Run it](../README.md#run-it) and look at the colours and type in all three states.

| | |
|---|---|
| **Issue** | The style guide's art direction had no tokens or fonts in code. |
| **Reproduce** | `src/styles.scss` and STYLE-GUIDE "Colour", "Type", "Spacing and layout". |
| **Check** | Each state has ground, ink and accent roles on `:root`, listed in the style guide; text pairs pass WCAG AA; one display face per state and a monospaced face are self-hosted with an open licence; no component uses a literal colour (404 page excepted, coupled). |

<details>
<summary>Next action, estimates and PR history</summary>

**Next action / closure evidence:** built 2026-11-24: five palette tokens and four roles per state, contrast 6.3:1 to 17.4:1 for every text pair (the lime accent was a fill only; replaced in #2), Rubik Glitch and JetBrains Mono from `@fontsource` (OFL-1.1, Latin subset), type, spacing and layout tokens, all listed in the style guide. Owner review 2026-11-24 asked for three fonts: #2 adds Anton (work, replaced by Black Ops One in #3; Audiowide for the play foot line came in #3 and went in #4) and Major Mono Display (sleep), both `@fontsource` 5.3.0, OFL-1.1; roles per state come from one mixin per tone, `--vb-lime` replaced by `--vb-green` (marks only), sleep accent black. Next: the owner's second look with F-003.

**Estimates:** Small remaining effort: adjustments after the owner's review. Reassessed 2026-11-24 after implementation; not acceptance evidence.

| Field | Value |
|---|---|
| PR / evidence | [#1](https://github.com/voidbrain/voidbrain.net/pull/1); [#2](https://github.com/voidbrain/voidbrain.net/pull/2): three display faces, tones |
| Opened | 2026-11-24 |
| Verification | Documentation · 2026-11-24 · tokens and contrast computed and listed; Browser · 2026-11-24 · agent screenshots of the three states; CI · 2026-11-24 · green on #2–#4; Human · Pending |
| Reviewed | 2026-12-14 |

</details>

---

### F-007

**Repository remote, CI and deploy to the Apache host**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🔴 | 🔺 P1 | Open | 🟢 Small |

🧑 **→ Human action required: Decision**<br />Choose manual upload or FTPS as the deploy method, and the branch protection for `main`, in [design](DESIGN.md#open-decisions).

| | |
|---|---|
| **Issue** | The code now lives on GitHub, but `main` has no protection or required checks, and there is no way yet to put the build on the voidbrain.net host. |
| **Reproduce** | `gh api repos/voidbrain/voidbrain.net/branches/main --jq .protected` prints `false`; README "Deploying" names no upload method. |
| **Check** | `main` is protected with the `CI` workflow required; a PR runs CI green; the upload (manual script or CI job) puts `dist/voidbrain-net/browser/` on the host without deleting legacy folders, following the [deploy steps](DESIGN.md#deploy-steps), and the README says how. |

<details>
<summary>Next action, estimates and PR history</summary>

**Next action / closure evidence:** Owner, 2026-12-14: "cannot use ftp"; the answer for a manual upload was the [deploy steps](DESIGN.md#deploy-steps) in the host's file manager. DESIGN, README and the #14 workflows still name FTPS, and [#16](https://github.com/voidbrain/voidbrain.net/pull/16) (FTPS check fix) is open: the owner decides whether manual upload replaces FTPS. Branch protection for `main` is still the owner's setting. Dependabot watches the pinned actions (#17, #18). Earlier evidence: [archive](archive/evidence-2026.md#f-007).

**Estimates:** Small remaining effort, about 1 agent hour to align DESIGN, README and the workflows with the owner's deploy method; the rest is the owner's settings. Reassessed 2026-12-14; not acceptance evidence.

| Field | Value |
|---|---|
| PR / evidence | [#1](https://github.com/voidbrain/voidbrain.net/pull/1) (remote `origin` = `voidbrain/voidbrain.net`); [#14](https://github.com/voidbrain/voidbrain.net/pull/14) (FTPS workflows); [evidence archive](archive/evidence-2026.md#f-007) |
| Opened | 2026-11-24 |
| Verification | CI · 2026-12-14 · green on every merged PR (#1–#11, #14, #17, #18); Deploy · Pending; Branch protection · Pending |
| Reviewed | 2026-12-14 |

</details>

---

### F-008

**Security headers for the new page**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🟡 | 🔹 P3 | Implemented | 🟢 Small |

🧑 **→ Human action required: Procedure**<br />After the deploy (F-007), check the headers on the live page as [DESIGN, Legacy paths](DESIGN.md#legacy-paths) point 6 lists them.

| | |
|---|---|
| **Issue** | The page sent no Content-Security-Policy, `Referrer-Policy` or `nosniff` header (full audit of 2026-12-14, proposal P-1, accepted by the owner the same day). |
| **Reproduce** | `npm run build && npm run test:legacy`; after deploy, `curl -sI https://www.voidbrain.net/`. |
| **Check** | `/`, `/index.html` and `/404.html` send the CSP, `Referrer-Policy` and `nosniff`; the bundles send `nosniff`; legacy folders' pages and `/old/` send none of them, and a 404 anywhere (the new 404 page) sends the CSP; the page loads in a browser with no CSP violation, the 3D figure included; the same on the live host. |

<details>
<summary>Next action, estimates and PR history</summary>

**Next action / closure evidence:** built 2026-12-14 in [#22](https://github.com/voidbrain/voidbrain.net/pull/22): headers in `public/.htaccess` keyed on the request path; critical CSS inlining off, so the page has no inline script; `test:legacy` checks the headers present and absent (133 requests; a mutation that sent them everywhere failed 3 cases). Headless Chrome against the local Apache: Play rendered with the three.js canvas, no CSP violation (a planted inline script was refused, so violations are reported). Review: design-reviewer, fresh context, no blockers; its two should-fix items (whole-policy assertions, 404 responses tested and documented) and the `.glb` note are in #22. Next: the live check after deploy.

**Estimates:** Small remaining effort: the owner's live check. Estimated 2026-12-14; not acceptance evidence.

| Field | Value |
|---|---|
| PR / evidence | [#22](https://github.com/voidbrain/voidbrain.net/pull/22); [audit](audits/2026-12-14-full.md) P-1 |
| Opened | 2026-12-14 |
| Verification | Apache · 2026-12-14 · 133 requests passed (macOS httpd); Browser · 2026-12-14 · headless Chrome, no CSP violation; Live · Pending (F-007) |
| Reviewed | 2026-12-14 |

</details>

---

### F-009

**Browser test suite with an axe pass**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🟡 | 🔹 P3 | Implemented | 🟢 Small |

💻 **→ Human action required: No**<br />Verify on the green CI of #23 (jobs `check` and `e2e`) after it merges.

| | |
|---|---|
| **Issue** | Pointer, touch, rendering and accessibility were tested only in jsdom, and the harness's axe step had no suite to run (full audit of 2026-12-14, proposal P-2, accepted by the owner the same day). |
| **Reproduce** | `npx playwright install chromium`, then `npm run e2e`; CI job `e2e`. |
| **Check** | CI runs the `@axe` tests and then the browser tests, green, in desktop and phone Chromium; the axe pass covers every state; switching, touch swipes and the figure's loading are tested in a real browser. |

<details>
<summary>Next action, estimates and PR history</summary>

**Next action / closure evidence:** built 2026-12-14 in [#23](https://github.com/voidbrain/voidbrain.net/pull/23): Playwright 1.66 against `ng serve --configuration production`, desktop and Pixel 7 Chromium; `e2e/site.spec.ts` with the axe pass per state (`tools/axe-routes.mjs`, after the switch slide settles), buttons, hash and back button, arrow keys, real touch swipes through CDP, the figure loading with no console error; CI job `e2e` after `check`. Locally 8 pass, 3 skip by device; the axe pass fails on desktop `/#work`: the decorative mark `NO_REAL_DATA` (white on `#a6ff00`, 1.24:1, 7 px), in the `aria-hidden` marks layer. Owner, 2026-12-14: "Leave it as it is": the marks keep their colours and the axe pass does not measure contrast on `.mark` ([decision](decisions/decorative-marks-contrast.md)); locally 9 pass, 3 skip by device. A browser test for B-001's scroll then drag was dropped: it passed without the fix too (Chrome cancels no pointer on a synthetic vertical pan), so it proved nothing.

**Estimates:** Small remaining effort: the CI run. Estimated 2026-12-14; not acceptance evidence.

| Field | Value |
|---|---|
| PR / evidence | [#23](https://github.com/voidbrain/voidbrain.net/pull/23); [audit](audits/2026-12-14-full.md) P-2 |
| Opened | 2026-12-14 |
| Verification | Browser · 2026-12-14 · local Chromium: 9 passed, 3 skipped by device (after the owner's decision; before it, 1 axe failure on desktop `/#work`); CI · Pending |
| Reviewed | 2026-12-14 |

</details>

---

## Other changes

- 2026-12-14, [#17](https://github.com/voidbrain/voidbrain.net/pull/17): harness reconciled from v10.9.0 to v14.1.0. Copied files match the tag; adapted files merged from the template diff; STYLE-GUIDE "UI families" filled from the site's own parts; Dependabot for pinned actions (owner, 2026-12-14). Not adopted: the shared UI library and its baseline ([decision](decisions/no-shared-ui-library.md)); the axe CI step (no browser suite). Review: design-reviewer, fresh context, no blockers; its fixes are in the PR. Verification: CI green, merged 2026-12-14; Dependabot's first PR, [#18](https://github.com/voidbrain/voidbrain.net/pull/18) (`setup-node` v7.2.0 in `deploy.yml`), merged with green CI.

## How to use this file

| Status | Requirements | Next statuses and conditions | Priority cue |
|---|---|---|---|
| **🔴 Open** | Reproducible bug or agreed capability; scope and next action recorded. | - **Investigate** if cause/scope is uncertain<br>- **Implemented** when code is complete<br>- **Blocked** if a named dependency prevents progress<br>- **Closed** if cancelled/superseded, with reason. | Coloured |
| **🟠 Investigate** | Report and unanswered question recorded; next diagnostic identified. | - **Open** when scope/cause is established<br>- **Implemented** when fixed<br>- **Blocked** if evidence/dependency is unavailable<br>- **Closed** if duplicate/not reproducible after documented investigation, with reason. | Coloured |
| **🟡 Implemented** | Code exists; required verification remains pending. | - **Verified** when all acceptance checks pass (automated ones: the merged PR's green CI run)<br>- Open or Investigate if a check fails<br>- **Blocked** if a required check cannot proceed. | Coloured |
| **🟢 Verified** | All acceptance checks passed; date, method and evidence recorded, including human/device checks when required. | - **Closed** when no action remains and resolution is recorded<br>- **Open** or **Investigate** if new evidence invalidates verification. Do not leave completed items here indefinitely. | Coloured |
| **🟣 Blocked** | Specific blocker, affected work/check and resume condition recorded. | - Return to **Open**, **Investigate** or **Implemented** when unblocked<br>- **Verified** only after all checks pass<br>- **Closed** if cancelled/superseded, with reason. | Grey ◻️ |
| **🔵 Closed** | Resolution recorded and item archived. | - **Open** or **Investigate** if reopened by new evidence<br>Retain ID, original Opened date and historical closure record. | Grey ◻️ |

Follow [Backlog rules](BACKLOG-RULES.md) for updating records, reconciling PR/CI evidence, stale-state review, closure/archiving, human dependencies and table validation. Preserve stable IDs and existing user edits.

Each item shows its ID and title, a summary table (status with its colour, priority, effort size; with source-owned records also remaining time, Depends on, Unlocks and Procedures and Decisions, 🧑 where the record or one of its ready steps waits on that kind of human action, ⏳ before the face while that owner step still waits on earlier steps (B-156); an answered decision that outlives its record gets a page in [docs/decisions/](decisions/README.md)), the human or next action, and Issue / Reproduce / Check. Expand the closed details for next actions, estimate rationale, PR history, dates and verification. Effort, from the remaining agent hours (owner time apart): 🟢 Small ≤1 h · 🟡 Medium ≤4 h · 🔴 Large ≤8 h · 🟣 Very large more; work still estimated in days: 🟢 Small ≤1 day · 🟡 Medium 2–3 days · 🔴 Large ≥4 days. Status and verification evidence describe progress; effort is an estimate of work still required. A `---` line ends every item.
