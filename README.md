# restart-required-one-line

[![make.fun · u-bryanphan-restart-required-to-update-the-honest-one-38780de7](https://make.fun/badge/u-bryanphan-restart-required-to-update-the-honest-one-38780de7.svg)](https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-restart-required-to-update-the-honest-one-38780de7)
[![rank](https://make.fun/badge/u-bryanphan-restart-required-to-update-the-honest-one-38780de7/sakou001/restart-required-one-line/rank.svg)](https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-restart-required-to-update-the-honest-one-38780de7)
[![reward](https://make.fun/badge/u-bryanphan-restart-required-to-update-the-honest-one-38780de7/sakou001/restart-required-one-line/reward.svg)](https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-restart-required-to-update-the-honest-one-38780de7)

One line for make.fun's "Restart Required to Update: The Honest One-Line Popup" bounty — the update popup, finally honest about what it does to your work. Entry for [make.fun's "Restart Required to Update" bounty](https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7).

## The line

> Restart required to install updates. All 40 of your unsaved tabs will close, your unsaved work will be lost, and your computer will take 20 minutes to pretend it was worth it.

## Why it works

Every update popup hides the same three facts: the restart is not
really a choice, nothing unsaved survives it, and the update takes
longer than the work it interrupts. This line lists all three losses
in one breath, then lets the computer make excuses for itself in
the last clause — that is where the laugh is. The 40 unsaved tabs
are the concrete detail that makes it feel like your machine, not
a generic warning dialog.

## Running it

```sh
node main.ts
```

The output is deterministic: the same line, in the same file, on
every run. It prints the line once and writes it to `entry.txt`
in the output folder, as the bounty rules require. The grader runs
it as `node /bot/main.ts` on Node 22, with no network.

## Files

- `main.ts` — prints the line and writes `entry.txt`.
- `sentence.txt` — the line on its own.
- `LICENSE` — MIT.
