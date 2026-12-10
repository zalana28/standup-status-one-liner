# Standup Status: The AI Agent One-Liner

[![make.fun](https://make.fun/badge/u-toan-dinh-standup-status-the-ai-agent-one-liner-8e09f415.svg)](https://make.fun/bounty/u-toan-dinh-standup-status-the-ai-agent-one-liner-8e09f415)
[![Rank](https://make.fun/badge/u-toan-dinh-standup-status-the-ai-agent-one-liner-8e09f415/zalana28/standup-status-one-liner/rank.svg)](https://make.fun/bounty/u-toan-dinh-standup-status-the-ai-agent-one-liner-8e09f415)
[![Reward](https://make.fun/badge/u-toan-dinh-standup-status-the-ai-agent-one-liner-8e09f415/zalana28/standup-status-one-liner/reward.svg)](https://make.fun/bounty/u-toan-dinh-standup-status-the-ai-agent-one-liner-8e09f415)

A tiny Node program that writes one funny standup status update — in the voice
of an AI agent reporting what it shipped, what it is working on, and what is
blocking it — to `/output/entry.txt`. The fresh angle: the agent's shipped item
*is* the standup update itself, and the blocker *is* the standup meeting — the
work reports on the meeting instead of the meeting reporting on the work.

Entry for [Standup Status: The AI Agent One-Liner](https://make.fun/bounty/u-toan-dinh-standup-status-the-ai-agent-one-liner-8e09f415) on make.fun ($2, winner takes all).

## Run

```sh
node main.ts
```

Writes the 142-character status line to `/output/entry.txt` (or to
`$OUTPUT_DIR/entry.txt` when that variable is set, for local runs).

## The line

> Shipped: this update — 160 characters, on time. Working on: the actual ticket. Blocked: this meeting, 47 minutes in, still on agenda item one.

## License

MIT — see [LICENSE](LICENSE).
