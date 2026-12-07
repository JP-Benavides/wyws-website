# Sleep Game Implementation Plan

> Execute inline using superpowers:executing-plans. User approved implementation; proceed without another approval gate.

**Goal:** Build a modern one-fact, one-guess sleep geography game.
**Architecture:** Preserve vanilla Vite and atlas. Separate pure geography/game rules, curated questions, and UI. Reuse local SVG boundaries for both display and scoring.
**Tech Stack:** JavaScript, CSS, SVG, Node test runner, Vite.
**Spec:** docs/superpowers/specs/2026-12-07-sleep-game-design.md

## Global Constraints
Use approved light/cobalt tokens and two fonts. Retain all existing stories in Explore. No new runtime dependencies. One irreversible guess per question within a session. Approximate distances use the displayed simplified borders.

## Review Focus
- Border/inside and distant guesses: geometry tests.
- Rapid or repeated submission: state tests and browser checks.
- Regional findings without a unique country: exclude from questions; test coverage.
- Mobile taps versus drags and keyboard controls: browser checks.
- Failed map load and exhausted deck: retry and completion browser checks.

## Tasks
- [x] 1. Write failing tests for distance, scoring, immutable submissions and question exhaustion. Implement src/game-rules.js and src/questions.js; verify with node --test.
- [x] 2. Implement src/game.js and new page layout/styles; keep atlas in src/atlas.js. Load local fonts and define tokens. Verify syntax and production build.
- [x] 3. Browser-test game, Explore, error/retry, keyboard, mobile overflow and completion. Capture 390px and 1440px screenshots, inspect visually, fix issues and rerun affected checks.

## Execution ledger
- Ruling: Work in the existing user-approved workspace to preserve the prior uncommitted source-removal changes; do not commit/publish without request.
- Ruling: Use 12 country-specific stories. Three regional family findings and global climate findings cannot fairly identify one country and remain in Explore.
- Ruling: Score = round(5000 × exp(-distanceKm / 2000)); inside = 5000. Each round permits pin repositioning before locking, never after.

- Task 1 complete: eight Node tests pass, covering actual country geometry and scoring/state edge cases.
- Task 2 complete: approved visual system, local fonts, responsive game and preserved Explore; build and syntax checks pass.
- Task 3 complete: production browser flow passes at 1440×1000 and 390×844; screenshot inspection complete; no horizontal overflow or browser errors.
- Review fix: reproduced collapsed filtered Explore list panels; restored minimum list height; browser regression checks pass for schedules and worldwide climate stories.
- Preview fix: aligned preview base with build base /wyws-website/ after reproducing HTML responses for script paths.
