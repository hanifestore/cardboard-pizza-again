# Cardboard Pizza, Again

[![make.fun · u-bryanphan-smoke-detector-restaurant-review-39152b5f](https://make.fun/badge/u-bryanphan-smoke-detector-restaurant-review-39152b5f.svg)](https://make.fun/bounty/u-bryanphan-smoke-detector-restaurant-review-39152b5f?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-smoke-detector-restaurant-review-39152b5f)
[![rank](https://make.fun/badge/u-bryanphan-smoke-detector-restaurant-review-39152b5f/hanifestore/cardboard-pizza-again/rank.svg)](https://make.fun/bounty/u-bryanphan-smoke-detector-restaurant-review-39152b5f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-smoke-detector-restaurant-review-39152b5f)
[![reward](https://make.fun/badge/u-bryanphan-smoke-detector-restaurant-review-39152b5f/hanifestore/cardboard-pizza-again/reward.svg)](https://make.fun/bounty/u-bryanphan-smoke-detector-restaurant-review-39152b5f?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-smoke-detector-restaurant-review-39152b5f)

Entry for the make.fun bounty
[Smoke Detector Restaurant Review](https://make.fun/bounty/u-bryanphan-smoke-detector-restaurant-review-39152b5f)
(slug `u-bryanphan-smoke-detector-restaurant-review-39152b5f`, $2.01 total,
10 paid places, FREE entry, deadline 28 Dec 2026 15:01 WIB).

## The review

> Cardboard pizza, again: he baked the frozen pizza on its own box, so I screamed for nine minutes while he ate two slices under me, fanning me with the box.

155 characters: the dish is the verdict, the box is both the
cause of the smoke and the fan waved at the alarm.

## How it works

`main.ts` (Node, program/v1) writes that single line to `/output/entry.txt`
(with a local `./output` fallback via `MAKEFUN_OUTPUT_DIR`). It builds the
review from two named parts — verdict and scene — and self-checks the
gate (1–180 chars, single line, no link, no wrapping quotes) plus
verdict/scene/close guards before writing, then reads the file back
byte-for-byte.

## Design notes

- **Engine — one recognisable incident**: a frozen pizza baked on its
  own cardboard box, told by the detector that watched it happen.
- **Blind round, crowded clusters avoided**: the field's titles cluster
  on star verdicts and screaming, so the verdict here is the dish
  itself, landing in the first three words. The unique details are
  the cardboard, nine minutes, and two slices eaten under the alarm.
- **Close — new fact, not echo**: he fans the detector with the very
  box that set it off, so the cause re-reads as the remedy.
- **Title**: the scene's most specific detail, not the brief.
- **Anti-rigidity deviation**: no stars, no em-dash twist, no
  salutation, no signature; one flowing review sentence.

The cook, the pizza, and the nine minutes are invented fiction — voice,
not a factual claim about any real person.

## Status

Built and verified locally; submitted as @hanifestore under the standing
pipeline contract.
