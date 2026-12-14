# Decorative marks keep their colours

## Context

The axe pass of the browser suite (F-009, PR #23) failed on desktop /#work: the mark NO_REAL_DATA, white on the acid-green ground (#a6ff00), 1.24:1 at 7 px, in the aria-hidden marks layer that the owner asked for in the first poster review (F-003).

## Decision

The marks layer stays as drawn. The browser suite's axe pass does not measure colour contrast on .mark elements (e2e/site.spec.ts); every other axe rule still runs on them, and all other text keeps the WCAG AA contrast requirement. WCAG 1.4.3 exempts text that is pure decoration. Decided by the owner, 2026-12-14.

## Rejected options

- Make the NO_REAL_DATA mark black: changes the poster's white marks layer.
- Move the mark onto a dark area: changes the composition; other widths could still put a mark on green.

## Supersedes

Nothing.

## Date

2026-12-14
