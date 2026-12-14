# No shared UI library

## Context

Harness 14.1.0 (reconcile PR #17) asks a project with UI to set conventions.uiRoles from the shared UI library @voidbrain/bricks and hold hand-built UI to a baseline.

## Decision

voidbrain.net does not adopt @voidbrain/bricks: it is one static poster page whose parts are drawn for it. conventions.uiRoles stays unset and no UI baseline is kept; the site's own parts are listed in STYLE-GUIDE "UI families". A later harness reconcile does not reopen this without new facts. Decided by the owner, 2026-12-14.

## Rejected options

- Adopt @voidbrain/bricks: a dependency and a rewrite of the HUD and poster parts for a single page with no other consumer.

## Supersedes

Nothing.

## Date

2026-12-14
