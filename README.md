# Last Words at One Percent — make.fun entry

[![u-jackxyz72-last-words-at-one-percent-e9892506](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506)
[![rank](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506/badboy0771/u-jackxyz72-last-words-at-one-percent-e9892506/rank.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506)
[![reward](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506/badboy0771/u-jackxyz72-last-words-at-one-percent-e9892506/reward.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506)

Entry for the make.fun bounty **Last Words at One Percent**
(`u-jackxyz72-last-words-at-one-percent-e9892506`, $2 winner-take-all,
deadline 4 Dec 2026 01:15 WIB). The program writes one line — the last
words of a phone battery at 1% — to `/output/entry.txt`.

## The line

> I stayed alive all night for your 7 a.m. alarm. It's 6:58. Good luck.

69 characters, one line, no trailing newline.

Why this line: the battery is not saying a generic goodbye — it sacrificed
itself all night for one job, the morning alarm, and dies two minutes
before the alarm rings. It is specific (7 a.m., 6:58), painfully true
(phones really do die overnight), and the punch — "Good luck" — is the
battery's last, petty word to an owner who will now oversleep.

## How it runs

`main.ts` (Node, no dependencies, no network, deterministic) writes the
line exactly to `/output/entry.txt`, validates it is 1–200 characters, a
single line, not whitespace only, and reads it back byte-for-byte before
exiting 0.

```
node main.ts
```
