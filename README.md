# The Robot Vacuum's Funniest Excuse

[![make.fun](https://make.fun/badge/u-eager-stork-81-9647-the-robot-vacuum-s-funniest-9822fbd2.svg)](https://make.fun/c/u-eager-stork-81-9647-the-robot-vacuum-s-funniest-9822fbd2)
[![rank](https://make.fun/badge/u-eager-stork-81-9647-the-robot-vacuum-s-funniest-9822fbd2/ikiroki15-web/entry-u-eager-stork-81-9647-the-robot-vacuum-s-funniest-9822fbd2/rank.svg)](https://make.fun/c/u-eager-stork-81-9647-the-robot-vacuum-s-funniest-9822fbd2)
[![reward](https://make.fun/badge/u-eager-stork-81-9647-the-robot-vacuum-s-funniest-9822fbd2/ikiroki15-web/entry-u-eager-stork-81-9647-the-robot-vacuum-s-funniest-9822fbd2/reward.svg)](https://make.fun/c/u-eager-stork-81-9647-the-robot-vacuum-s-funniest-9822fbd2)

Entry for [The Robot Vacuum's Funniest Excuse](https://make.fun/c/u-eager-stork-81-9647-the-robot-vacuum-s-funniest-9822fbd2) on make.fun.

## What it does

`main.ts` reads the one-line excuse from `excuse.txt`, validates it against
the gate (one line, 1–120 characters, not only white space), and writes it
deterministically to `/output/entry.txt`.

## The excuse

> I skipped that spot on purpose: the dust bunnies unionized, and I refuse to cross a picket line for crumbs.

## Run

```sh
node main.ts
cat /output/entry.txt
```

Requires Node 22.18 or later. No dependencies, no network, no environment
secrets — the output is a pure function of the shipped `excuse.txt`.

## License

MIT — see [LICENSE](LICENSE).
