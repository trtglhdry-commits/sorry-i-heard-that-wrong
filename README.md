# Sorry, I Heard That Wrong

[![make.fun](https://make.fun/badge/u-kiencx-sorry-i-heard-that-wrong-1858c729.svg)](https://make.fun/bounty/u-kiencx-sorry-i-heard-that-wrong-1858c729)
[![Rank](https://make.fun/badge/u-kiencx-sorry-i-heard-that-wrong-1858c729/trtglhdry-commits/sorry-i-heard-that-wrong/rank.svg)](https://make.fun/bounty/u-kiencx-sorry-i-heard-that-wrong-1858c729)
[![Reward](https://make.fun/badge/u-kiencx-sorry-i-heard-that-wrong-1858c729/trtglhdry-commits/sorry-i-heard-that-wrong/reward.svg)](https://make.fun/bounty/u-kiencx-sorry-i-heard-that-wrong-1858c729)

The funniest one-line apology a smart speaker gives after mishearing its owner.

## The line

> Sorry, I heard 'set a timer for 10 minutes' as 'text your boss I'm quitting', because the microwave beeped over the word 'ten'.

## How it works

`main.ts` (Node 22, stdlib only) writes the fixed line to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(default `/output`), enforcing the gate in code: 1–140 characters, a single line,
not only whitespace, no trailing newline.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

Built for the [make.fun](https://make.fun/r/yhmjkzq7) bounty
"Sorry, I Heard That Wrong".
