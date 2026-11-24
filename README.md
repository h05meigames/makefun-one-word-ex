# One Word From Your Ex

[![make.fun · u-brave-eagle-12-one-word-from-your-ex-cfd97ba2](https://make.fun/badge/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2.svg)](https://make.fun/bounty/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2?utm_source=github&utm_medium=readme&utm_campaign=u-brave-eagle-12-one-word-from-your-ex-cfd97ba2)
[![rank](https://make.fun/badge/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2/h05meigames/makefun-one-word-ex/rank.svg)](https://make.fun/bounty/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-brave-eagle-12-one-word-from-your-ex-cfd97ba2)
[![reward](https://make.fun/badge/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2/h05meigames/makefun-one-word-ex/reward.svg)](https://make.fun/bounty/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2?utm_source=github&utm_medium=readme&utm_campaign=u-brave-eagle-12-one-word-from-your-ex-cfd97ba2)

One original word — the word my ex would use to describe me — written for
the
[u-brave-eagle-12-one-word-from-your-ex-cfd97ba2](https://make.fun/bounty/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2)
bounty on [make.fun](https://make.fun/r/0ene8b3q).

## The word

> exhausting

Ten characters. Not dramatic — dramatic is a word an ex says with a
shrug, and it almost flatters. Exhausting is the painfully honest verdict:
it says being with me drained them, every day together, not just the loud
moments. The laugh and the sting, in one word.

## How it works

`main.ts` (Node 22+, standard library only) writes the word to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`) — one word,
UTF-8, no trailing newline, 10 characters, well within the 1–24 character
limit. It guards the length (1–24 characters, not only white space),
rejects any whitespace or control character so the entry stays a single
word, writes the file, then reads it back and fails loudly if the read-back
differs from the word — and checks the file's byte length matches too, so
an encoding drift can never silently ship. It prints the same word to
stdout.
