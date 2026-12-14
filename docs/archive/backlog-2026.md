# Backlog archive, 2026

Closed records, in closing-date order. Dated history, not current status ([archive](README.md)).

<!-- archive-recap:start -->
## Weekly closure recaps

Closed records in this archive, grouped by closing date (Monday–Sunday). Links open the first section for that week; current status stays in the active backlog.

| Closing week | Features closed | Bugs closed |
|---|---:|---:|
| [2026-12-14 – 2026-12-20](#archive-week-2026-12-14) | 1 | 0 |
<!-- archive-recap:end -->

<a id="archive-week-2026-12-14"></a>
## Closed 2026-12-14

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
