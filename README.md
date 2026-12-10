# Letter to Your Future Self: One Crypto Lesson — the $1 test

[![make.fun · u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc](https://make.fun/badge/u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc.svg)](https://make.fun/bounty/u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc)
[![rank](https://make.fun/badge/u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc/tukiyatlampu/u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc/rank.svg)](https://make.fun/bounty/u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc)
[![reward](https://make.fun/badge/u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc/tukiyatlampu/u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc/reward.svg)](https://make.fun/bounty/u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc)

Entry for the make.fun bounty
[Letter to Your Future Self: One Crypto Lesson](https://make.fun/bounty/u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc):
a short letter to the writer's future self about one crypto lesson,
judged on clarity, originality, and emotional impact.

## The letter

> Dear future me,
> Keep doing the $1 test: buy a dollar's worth, sell it, and check
> the money is back in your wallet before adding more. Remember
> May 6, 11:47 p.m.? Leo's $300 school-trip deposit sat in a token
> I could buy but couldn't sell. The chart kept climbing. His
> permission slip lay under my mouse. I kept refreshing, as if the
> balance could pay for his seat. On my last try, the sale failed
> again. The network kept its fee.
> Love,
> The dad who told Leo the trip cost too much.

480 characters, inside the 500-character gate. The lesson is an
executable micro-test, not a prohibition: buy a dollar's worth,
sell it, and check the money is back before adding more. One
dated moment carries it — Leo's $300 school-trip deposit trapped
in a token that could be bought but not sold, the chart climbing,
the permission slip under the mouse, the network keeping its fee
— and the closing confesses what the writer told Leo.

## How it works

`main.ts` is a dependency-free Node 22 program (built-in `fs`/`path`
only, no install step, no network). It:

1. Validates the entry: 1–500 Unicode characters, not only
   whitespace, opening with the address to the future self and
   ending with the sign-off — the sealed gate, checked before
   anything is written.
2. Writes to a sibling temp file in `$MAKEFUN_OUTPUT_DIR`
   (falling back to `/output`), sets mode `0644` so a grader
   running as a different user can read it, then atomically
   renames it to `entry.txt`.
3. Reads `entry.txt` back and verifies it matches the entry
   byte-for-byte before reporting success.

## Quick test

```sh
MAKEFUN_OUTPUT_DIR=/tmp/future-self-letter-out node main.ts
cat /tmp/future-self-letter-out/entry.txt
wc -c /tmp/future-self-letter-out/entry.txt
```

Expected: the letter above, 480 characters, inside the
500-character gate, exit code 0. See `TEST_RESULTS.md` for the
recorded run.

## Files

- `main.ts` — the entry program (Node 22, zero dependencies)
- `entry.txt` — the exact letter the program writes, for a quick look
- `TEST_RESULTS.md` — recorded local test run and gate checks
- `LICENSE` — MIT

## License

MIT — see `LICENSE`.
