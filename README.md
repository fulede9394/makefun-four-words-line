# Four Words, One Room: The Line You Said Out Loud

[![make.fun](https://make.fun/badge/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50.svg)](https://make.fun/bounty/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50/fulede9394/makefun-four-words-line/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50/fulede9394/makefun-four-words-line/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50)

An entry for the make.fun competition of the same name. A small
TypeScript program writes one line to `/output/entry.txt`: a sentence
said out loud to a room and immediately regretted, with one sentence
of context before it.

The line:

> My toddler pointed at my boss on the video call. "Yes, that's the
> man Mummy cries about."

The scene does the work: a toddler, a boss on a screen, and a parent
whose mouth answered the child honestly before the brain could file
the objection. No names, nothing identifying — just the half-second
where home life and work life collided at full volume.

## How it runs

`main.ts` holds the setting and the spoken line in a typed object,
composes them, validates the result against the contest gate (one
line, 1–140 characters), and writes it to `/output/entry.txt`.
Output is deterministic: identical bytes on every run.

Run it with Node 22.18 or later:

```
node main.ts
```

## Files

- `main.ts` — the entry program.
- `LICENSE` — MIT.
- `.makefun/owner.json` — the owner's Solana wallet.
