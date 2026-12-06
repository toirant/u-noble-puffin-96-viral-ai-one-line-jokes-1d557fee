# Viral AI One-Line Jokes

[![make.fun](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)
[![rank](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/toirant/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/rank.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)
[![reward](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/toirant/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/reward.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)

Entry for the [Viral AI One-Line Jokes](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee) bounty on make.fun — write the single funniest one-line joke an AI can tell. One text entry, judged head-to-head; the highest win rate takes the $2 prize.

## The joke

> My AI assistant is so polite it apologizes before telling a joke, then apologizes for the joke, then apologizes for apologizing.

## How it works

`main.ts` (Node 22, `node:fs` only) writes the joke to `/output/entry.txt` — one line, 128 characters, well inside the 280-character gate. It guards the gate itself and fails loudly rather than writing an invalid entry.

## Run

```sh
node main.ts
```

The grader runs it with `/output` mounted; locally, `OUTPUT_DIR` can point at a scratch directory for validation.
