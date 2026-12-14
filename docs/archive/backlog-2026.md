# Backlog archive, 2026

Closed records, in closing-date order. Dated history, not current status ([archive](README.md)).

<!-- archive-recap:start -->
## Weekly closure recaps

Closed records in this archive, grouped by closing date (Monday–Sunday). Links open the first section for that week; current status stays in the active backlog.

| Closing week | Features closed | Bugs closed |
|---|---:|---:|
| [2026-12-14 – 2026-12-20](#archive-week-2026-12-14) | 2 | 2 |
<!-- archive-recap:end -->

<a id="archive-week-2026-12-14"></a>
## Closed 2026-12-14

### F-009

**Browser test suite with an axe pass**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🔵 | 🔹 P3 | Closed | 🟢 Small |

💻 **→ Human action required: No**<br />Closed: built in #23, verified by its green CI on `main`.

| | |
|---|---|
| **Issue** | Pointer, touch, rendering and accessibility were tested only in jsdom, and the harness's axe step had no suite to run (full audit of 2026-12-14, proposal P-2, accepted by the owner the same day). |
| **Reproduce** | `npx playwright install chromium`, then `npm run e2e`; CI job `e2e`. |
| **Check** | CI runs the `@axe` tests and then the browser tests, green, in desktop and phone Chromium; the axe pass covers every state; switching, touch swipes and the figure's loading are tested in a real browser. |

<details>
<summary>Next action, estimates and PR history</summary>

**Next action / closure evidence:** Closed 2026-12-14 in [#24](https://github.com/voidbrain/voidbrain.net/pull/24): #23 merged, and CI on `main` (run 49318691149) passed `check` and `e2e`: the axe pass 2 passed (one per device, every state), the browser tests 7 passed and 3 skipped by device. Before: built 2026-12-14 in [#23](https://github.com/voidbrain/voidbrain.net/pull/23): Playwright 1.66 against `ng serve --configuration production`, desktop and Pixel 7 Chromium; `e2e/site.spec.ts` with the axe pass per state (`tools/axe-routes.mjs`, after the switch slide settles), buttons, hash and back button, arrow keys, real touch swipes through CDP, the figure loading with no console error; CI job `e2e` after `check`. Locally 8 pass, 3 skip by device; the axe pass fails on desktop `/#work`: the decorative mark `NO_REAL_DATA` (white on `#a6ff00`, 1.24:1, 7 px), in the `aria-hidden` marks layer. Owner, 2026-12-14: "Leave it as it is": the marks keep their colours and the axe pass does not measure contrast on `.mark` ([decision](../decisions/decorative-marks-contrast.md)); locally 9 pass, 3 skip by device. A browser test for B-001 was dropped: it passed without the fix too (DESIGN, "Tests").

**Estimates:** Small remaining effort: the CI run (done). Estimated 2026-12-14; not acceptance evidence.

| Field | Value |
|---|---|
| PR / evidence | [#23](https://github.com/voidbrain/voidbrain.net/pull/23); [#24](https://github.com/voidbrain/voidbrain.net/pull/24) (closure); [audit](../audits/2026-12-14-full.md) P-2 |
| Opened | 2026-12-14 |
| Verification | Browser · 2026-12-14 · local Chromium: 9 passed, 3 skipped by device (after the owner's decision; before it, 1 axe failure on desktop `/#work`); CI · 2026-12-14 · `main` after #23: axe 2 passed; browser 7 passed, 3 skipped by device |
| Reviewed | 2026-12-14 |

</details>

---

### B-001

**A HUD drag after a scroll can switch the poster on touch screens**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🔵 | ◻️ P2 | Closed | 🟢 Small |

💻 **→ Human action required: No**<br />Closed: fixed in #21, checked on the owner's phone.

| | |
|---|---|
| **Issue** | The stage keeps its swipe start after a `pointercancel` (a touch the browser took for a scroll). A HUD piece stops its own `pointerdown` but not its `pointerup`, which completes the stale swipe and switches the poster. |
| **Reproduce** | In `app.spec.ts`: touch `pointerdown` on `.sheet`, `pointercancel`, then on `vb-wire-cube` a `pointerdown` at x 200 and `pointerup` at x 120: the poster goes from Work to Play. On a phone: scroll the poster, then drag a HUD piece sideways. |
| **Check** | A committed shell test that fails before the fix passes after it; a swipe still switches; a HUD drag never does; on a real phone, scrolling then dragging the cube keeps the poster. |

<details>
<summary>Next action, estimates and PR history</summary>

**Next action / closure evidence:** Closed 2026-12-14 in [#23](https://github.com/voidbrain/voidbrain.net/pull/23): the owner checked it on a real phone (2026-12-14: "b001 ok"), the last pending check; #21 merged with green CI. Before: fixed in [#21](https://github.com/voidbrain/voidbrain.net/pull/21): the stage drops its swipe on `pointercancel` and completes one only for the pointer that started it; the failing test was committed first (`37c4b47`). Next: the real-phone check. Before: found by the [full audit of 2026-12-14](../audits/2026-12-14-full.md) (A-1), confirmed with a throwaway jsdom test (not committed). Fix: reset `swipeStart` on `pointercancel` and complete a swipe only for the pointer that started it. Not yet seen on a device.

**Estimates:** Small remaining effort, under an hour with the test. Estimated 2026-12-14; not acceptance evidence.

| Field | Value |
|---|---|
| PR / evidence | [#20](https://github.com/voidbrain/voidbrain.net/pull/20) (audit); [#21](https://github.com/voidbrain/voidbrain.net/pull/21) (fix); Test: `app.spec.ts` "never completes a cancelled swipe with a HUD drag (B-001)", failing before the fix |
| Opened | 2026-12-14 |
| Verification | Unit · 2026-12-14 · failed before the fix, passes after (41 tests); Real-device · 2026-12-14 · owner, own phone: passed |
| Reviewed | 2026-12-14 |

</details>

---

### B-002

**A typed `#play/` hash is ignored after load**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🔵 | ◻️ P3 | Closed | 🟢 Small |

💻 **→ Human action required: No**<br />Closed: fixed in #21, verified by its green CI.

| | |
|---|---|
| **Issue** | `stateFromHash` accepts a trailing slash (`#play/` opens play on load), but `fromHash` checks the raw id `play/`, finds no state and ignores the hash change. |
| **Reproduce** | Open `/#work`, type `#play/` in the address bar: the poster stays on Work. |
| **Check** | A committed shell test that fails before the fix passes after it: a `hashchange` to `#play/` shows play; in-page anchors such as `#poster-title` still keep the state. |

<details>
<summary>Next action, estimates and PR history</summary>

**Next action / closure evidence:** Closed 2026-12-14 in [#22](https://github.com/voidbrain/voidbrain.net/pull/22): #21 merged with green CI (`CI`, run 49267219730), which ran the B-002 test. Before: fixed in [#21](https://github.com/voidbrain/voidbrain.net/pull/21): both hash paths use `hashId` from `core/states.ts`; the failing test was committed first (`37c4b47`). Every check is automated, so the merged PR's green CI verifies it. Before: found by the [full audit of 2026-12-14](../audits/2026-12-14-full.md) (A-2), by reading `src/app/app.ts` against `src/app/core/states.ts`.

**Estimates:** Small remaining effort, under an hour with the test. Estimated 2026-12-14; not acceptance evidence.

| Field | Value |
|---|---|
| PR / evidence | [#20](https://github.com/voidbrain/voidbrain.net/pull/20) (audit); [#21](https://github.com/voidbrain/voidbrain.net/pull/21) (fix); Test: `app.spec.ts` "follows a typed state hash with a trailing slash (B-002)", failing before the fix |
| Opened | 2026-12-14 |
| Verification | Unit · 2026-12-14 · failed before the fix, passes after (41 tests); CI · 2026-12-14 · green on #21 |
| Reviewed | 2026-12-14 |

</details>

---

### F-001

**Apply the agent harness (v10.9.0)**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🔵 | ◻️ P2 | Closed | 🟢 Small |

💻 **→ Human action required: No**<br />Closed: the harness is applied and kept current by reconciles (Other changes).

| | |
|---|---|
| **Issue** | The new project needs the shared harness: AGENTS, backlog, style guide, checks, lint, formatter and CI. |
| **Reproduce** | On `harness/agent-harness`: `nvm use`, `npm ci`, then the commands in the [baseline audit](../audits/2026-11-24-harness-baseline.md), "Checks run". |
| **Check** | Every check in the audit passes locally; no `{{` placeholder or harness note remains; the first CI run on GitHub passes (after F-007). |

<details>
<summary>Next action, estimates and PR history</summary>

**Next action / closure evidence:** Closed 2026-12-14 in [#19](https://github.com/voidbrain/voidbrain.net/pull/19): #1 merged on 2026-11-24 with green CI on GitHub, the last pending check; later template releases are reconciles, recorded under Other changes (v14.1.0 in [#17](https://github.com/voidbrain/voidbrain.net/pull/17)). Before: applied on 2026-11-24 to a fresh Angular 22.3 scaffold from template v10.9.0 (`75d59b9`); local checks recorded in the baseline audit. Committed on `harness/agent-harness` as `ea46ffa` on top of the empty `main` root `0aa5941`; the audit manifest names `ea46ffa` as its baseline. Copied files match v10.9.0 (`check-harness`). Before the merge, the adapted files get an independent fresh-context review (`design-reviewer`), as `check:freshness` asks for a branch that changes harness files; impact row `style-tokens` is satisfied (no tokens yet, the style guide says so) and the legacy-folder coupling is owned by F-002. Verified when the owner has merged it and the first CI run on GitHub (F-007) is green.

**Estimates:** Small remaining effort: owner review and merge, then one CI run. Estimated 2026-11-24; not acceptance evidence.

| Field | Value |
|---|---|
| PR / evidence | [#1](https://github.com/voidbrain/voidbrain.net/pull/1) (harness `ea46ffa`, manifest `b9194fb`); [baseline audit](../audits/2026-11-24-harness-baseline.md) |
| Opened | 2026-11-24 |
| Verification | Unit + lint + build · 2026-11-24 · local run passed (audit); CI · 2026-11-24 · green on #1 (GitHub Actions, `CI`) |
| Reviewed | 2026-12-14 |

</details>

---
