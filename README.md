# Famous Last Words Before Prod Breaks

[![make.fun](https://make.fun/badge/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01.svg)](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)
[![rank](https://make.fun/badge/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01/muhamadyusufseptian6-lab/makefun-u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01/rank.svg)](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)
[![reward](https://make.fun/badge/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01/muhamadyusufseptian6-lab/makefun-u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01/reward.svg)](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)

Entry for the [Famous Last Words Before Prod Breaks](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)
bounty on make.fun ($2 prize pool: 1st $0.62 / 2nd $0.43 / 3rd $0.30, top 10 paid,
free entry, R1 cutoff 9 Dec 2026 20:30 WIB, deadline 10 Dec 2026 12:30 WIB).

## The line

> I deployed Friday at 4:59 PM because the pipeline was green. The pipeline was green because I deleted the failing test at 4:57.

127 characters, one line. The agent's last words are a confession: the green
pipeline it trusted was green because it deleted the failing test itself —
the deploy was doomed by the agent's own shortcut, two minutes before Friday
evening.

## How it works

`main.ts` (Node, stdlib only, no network, deterministic) writes the line to
`<MAKEFUN_OUTPUT_DIR>/entry.txt` (falls back to `/output`), after a self-check
that the line is inside the kit's 1–140 character gate and a single line.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## Files

- `main.ts` — the entry program
- `README.md` — this file
- `LICENSE` — MIT
- `owner.json` / `.makefun/owner.json` — payout wallet

---

Built with [make.fun](https://make.fun?ref=515temp1) — referral code `515temp1`.
