# Test results

Recorded from a real local run on 2026-12-10 (Node v24.22.1 locally;
the program uses only built-in `fs`/`path` modules and no syntax
beyond Node 22, matching the harness runtime).

## Command

```sh
MAKEFUN_OUTPUT_DIR=/tmp/future-self-letter-out node main.ts
cat /tmp/future-self-letter-out/entry.txt
wc -c /tmp/future-self-letter-out/entry.txt entry.txt .makefun/owner.json
stat -c '%a %s %n' /tmp/future-self-letter-out/entry.txt
cmp /tmp/future-self-letter-out/entry.txt entry.txt
```

## Output

```text
wrote 480 characters to /tmp/future-self-letter-out/entry.txt
exit=0
Dear future me,
Keep doing the $1 test: buy a dollar's worth, sell it, and check the money is back in your wallet before adding more. Remember May 6, 11:47 p.m.? Leo's $300 school-trip deposit sat in a token I could buy but couldn't sell. The chart kept climbing. His permission slip lay under my mouse. I kept refreshing, as if the balance could pay for his seat. On my last try, the sale failed again. The network kept its fee.
Love,
The dad who told Leo the trip cost too much.
 480 /tmp/future-self-letter-out/entry.txt
 480 entry.txt
  58 .makefun/owner.json
644 480 /tmp/future-self-letter-out/entry.txt
CMP-IDENTICAL
```

A second run into the same directory also exited 0 and left exactly
one file, `entry.txt` (mode 644, 480 bytes) — the atomic
temp-file-plus-rename write is idempotent and leaves no temp files.

## Gate checklist

- [x] `/output/entry.txt` written via `$MAKEFUN_OUTPUT_DIR`,
      falling back to `/output` when the variable is unset
- [x] UTF-8 text, 480 characters — inside the 1–500 gate
- [x] A real letter to the future self: address, one dated memory
      (May 6, 11:47 p.m.), one lesson, closing sign-off
- [x] Lesson is an executable micro-test (buy $1, sell it, check
      the money is back), not a prohibition or a list of tips
- [x] Validated before writing and read back byte-for-byte after
- [x] Mode 0644 set on the temp file before the atomic rename,
      so a grader running as a different user can read it
- [x] Zero dependencies, no network, no install step
- [x] `.makefun/owner.json` present, 58 bytes
- [x] Secret scan clean (no keys, tokens, passwords, or private
      key material anywhere in the package)

## How the letter was chosen

Six candidate moments were generated, then judged harshly against
the published criteria (letter form, clarity, originality,
emotional impact, craft). The honeypot mechanism scored highest
(84/100 as an outline) because the failure and the lesson are the
same act: a token you can buy but cannot sell is exactly what the
$1 buy-then-sell test exposes. Frozen-withdrawal, wrong-network,
liquidation, drainer, and depeg variants scored lower on
technical accuracy or emotional stakes. The rewritten letter
scored 94/100 in the judge pass; its remaining weakness is a
signature slightly too composed for an unguarded private letter.
