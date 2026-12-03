# Planet Earth v2.0 Patch Notes

[![make.fun · u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c](https://make.fun/badge/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c.svg)](https://make.fun/bounty/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c?utm_source=github&utm_medium=readme&utm_campaign=u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c)
[![rank](https://make.fun/badge/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c/suoyawangluo/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c/rank.svg)](https://make.fun/bounty/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c)
[![reward](https://make.fun/badge/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c/suoyawangluo/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c/reward.svg)](https://make.fun/bounty/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c?utm_source=github&utm_medium=readme&utm_campaign=u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c)

Entry for the [Planet Earth v2.0 Patch Notes](https://make.fun/bounty/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c) bounty on make.fun ($2, top 3 lines take the reward).

## What it does

`main.ts` writes one patch-note line for Planet Earth v2.0 to `/output/entry.txt`. The line is deterministic — no environment variables, no input files, no network — and it self-checks the gate (1–180 characters, a single non-blank line) before writing, failing loudly instead of shipping an invalid entry.

## The entry

> Fixed: Earth's weekends shipped at 1.5 days due to a rounding error; they now last the full documented two days.

(112 characters, one line.)

Why this line: it reads as a genuine changelog fix, names Earth, and recasts a universally true annoyance — weekends feeling too short — as a shipped software bug with a specific mechanism (a rounding error on Sunday night), all in a straight engineer's voice that never explains the joke.

## Run

Requires Node 22.18+ (Node 24 used here; the grader runs Node 22.23.4, which runs TypeScript directly):

```sh
node main.ts
cat /output/entry.txt
```
